require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { prisma } = require('./lib/prisma');
const { isAuthenticated, isAdmin } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'cherrys-kitchen-dev-secret';
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const verificationCodes = new Map();
const verifiedEmails = new Set();

const normalizeEmail = (value = '') => String(value).trim().toLowerCase();
const generateCode = () => String(Math.floor(100000 + Math.random() * 900000));
const setVerificationCode = (email, code) => {
  verificationCodes.set(normalizeEmail(email), { code, createdAt: Date.now() });
  setTimeout(() => verificationCodes.delete(normalizeEmail(email)), 15 * 60 * 1000);
};

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());
app.use(morgan('dev'));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  profilePhoto: user.profilePhoto,
  createdAt: user.createdAt,
});

const signToken = (user) => jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

const formatOrderNumber = () => {
  const today = new Date();
  const datePart = today.toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = String(Math.floor(Math.random() * 9000) + 1000);
  return `DK-${datePart}-${randomPart}`;
};

const getDeliveryFee = async (city = '') => {
  const settings = await prisma.deliverySettings.findMany();
  const normalized = city.toLowerCase();
  const match = settings.find((item) => normalized.includes(item.zoneName.toLowerCase().replace('lagos', '').trim()) || item.zoneName.toLowerCase().includes(normalized));
  return match ? match.deliveryFee : settings[0]?.deliveryFee || 2000;
};

const computeOrderTotals = async ({ subtotal, city, couponCode = null }) => {
  const settings = await prisma.deliverySettings.findMany();
  const deliveryFee = await getDeliveryFee(city);
  let discount = 0;

  if (couponCode) {
    const coupon = await prisma.coupon.findUnique({ where: { code: couponCode.toUpperCase() } });
    if (coupon && coupon.active && new Date(coupon.expiryDate) > new Date() && subtotal >= coupon.minimumOrder) {
      if (coupon.discountType === 'PERCENTAGE') {
        discount = Math.round((subtotal * coupon.discountValue) / 100);
      } else {
        discount = coupon.discountValue;
      }
    }
  }

  const total = Math.max(0, subtotal + deliveryFee - discount);
  return { deliveryFee, discount, total };
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'Cherry\'s Kitchen API is running' });
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const normalizedEmail = normalizeEmail(email);

    if (!name || !normalizedEmail || !password) {
      return res.status(400).json({ message: 'Name, email and password are required.' });
    }

    const existingUser = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existingUser) {
      return res.status(409).json({ message: 'A user with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email: normalizedEmail,
        phone: phone || null,
        password: hashedPassword,
      },
    });

    const code = generateCode();
    setVerificationCode(normalizedEmail, code);
    verifiedEmails.delete(normalizedEmail);

    return res.status(201).json({
      message: 'Verification code sent to your email. Use it to activate your account.',
      requiresVerification: true,
      email: normalizedEmail,
      verificationCode: code,
      user: publicUser(user),
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Registration failed.' });
  }
});

app.post('/api/auth/verify-code', async (req, res) => {
  try {
    const { email, code } = req.body;
    const normalizedEmail = normalizeEmail(email);
    const verification = verificationCodes.get(normalizedEmail);

    if (!verification || verification.code !== String(code).trim()) {
      return res.status(400).json({ message: 'Invalid or expired verification code.' });
    }

    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    verifiedEmails.add(normalizedEmail);
    verificationCodes.delete(normalizedEmail);
    const token = signToken(user);

    return res.json({
      message: 'Email verified successfully. Welcome back!',
      token,
      user: publicUser(user),
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Verification failed.' });
  }
});

app.post('/api/auth/social-login', async (req, res) => {
  try {
    const { provider, email, name } = req.body;
    const normalizedEmail = normalizeEmail(email);

    if (!provider || !normalizedEmail) {
      return res.status(400).json({ message: 'Provider and email are required.' });
    }

    let user = await prisma.user.findUnique({ where: { email: normalizedEmail } });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name: name || `${provider} user`,
          email: normalizedEmail,
          phone: null,
          password: await bcrypt.hash(`${provider}-social-signin-${Date.now()}`, 10),
        },
      });
    }

    verifiedEmails.add(normalizedEmail);
    const token = signToken(user);
    return res.json({
      message: `${provider} sign-in successful.`,
      token,
      user: publicUser(user),
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Social login failed.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    if (!verifiedEmails.has(normalizedEmail)) {
      const code = generateCode();
      setVerificationCode(normalizedEmail, code);
      return res.status(403).json({
        message: 'Your email is not verified. A new code has been sent to your email.',
        requiresVerification: true,
        email: normalizedEmail,
        verificationCode: code,
      });
    }

    const token = signToken(user);
    return res.json({ token, user: publicUser(user) });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Login failed.' });
  }
});

app.post('/api/auth/logout', async (_req, res) => {
  res.json({ success: true, message: 'Logged out successfully.' });
});

app.get('/api/auth/me', isAuthenticated, async (req, res) => {
  res.json({ user: publicUser(req.user) });
});

app.get('/api/categories', async (_req, res) => {
  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });
  res.json({ categories });
});

app.get('/api/products', async (req, res) => {
  try {
    const { category, search, sort = 'popular' } = req.query;

    let where = {};
    if (category) {
      where.category = { name: category };
    }
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      include: { category: true, reviews: true },
      orderBy: (() => {
        switch (sort) {
          case 'price-low': return { price: 'asc' };
          case 'price-high': return { price: 'desc' };
          case 'rating': return { rating: 'desc' };
          default: return { reviewCount: 'desc' };
        }
      })(),
    });

    const mappedProducts = products.map((product) => ({
      ...product,
      averageRating: product.reviews.length ? Number((product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length).toFixed(1)) : 0,
      reviewCount: product.reviews.length,
    }));
    res.json({ products: mappedProducts });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to load products.' });
  }
});

app.get('/api/products/:id', async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: req.params.id },
    include: { category: true, reviews: { include: { user: { select: { name: true } } } }, options: true },
  });

  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  const averageRating = product.reviews.length
    ? Number((product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length).toFixed(1))
    : 0;

  return res.json({ product: { ...product, averageRating, reviewCount: product.reviews.length } });
});

app.post('/api/products', isAuthenticated, isAdmin, async (req, res) => {
  const { categoryId, name, description, price, image, ingredients, available } = req.body;
  if (!categoryId || !name || !description || !price) {
    return res.status(400).json({ message: 'Category, name, description and price are required.' });
  }

  const product = await prisma.product.create({
    data: {
      categoryId,
      name,
      description,
      price: Number(price),
      image: image || 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
      ingredients: ingredients || '',
      available: available !== false,
    },
  });

  return res.status(201).json({ product });
});

app.put('/api/products/:id', isAuthenticated, isAdmin, async (req, res) => {
  const product = await prisma.product.update({
    where: { id: req.params.id },
    data: req.body,
  });

  res.json({ product });
});

app.delete('/api/products/:id', isAuthenticated, isAdmin, async (req, res) => {
  await prisma.product.delete({ where: { id: req.params.id } });
  res.json({ success: true, message: 'Product deleted.' });
});

app.post('/api/categories', isAuthenticated, isAdmin, async (req, res) => {
  const { name, description, image } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Category name is required.' });
  }

  const category = await prisma.category.create({
    data: { name, description, image },
  });
  res.status(201).json({ category });
});

app.put('/api/categories/:id', isAuthenticated, isAdmin, async (req, res) => {
  const category = await prisma.category.update({
    where: { id: req.params.id },
    data: req.body,
  });
  res.json({ category });
});

app.delete('/api/categories/:id', isAuthenticated, isAdmin, async (req, res) => {
  await prisma.category.delete({ where: { id: req.params.id } });
  res.json({ success: true, message: 'Category deleted.' });
});

app.get('/api/cart', isAuthenticated, async (req, res) => {
  let cart = await prisma.cart.findUnique({
    where: { userId: req.user.id },
    include: { items: { include: { product: true } } },
  });

  if (!cart) {
    cart = await prisma.cart.create({ data: { userId: req.user.id }, include: { items: { include: { product: true } } } });
  }

  res.json({ cart });
});

app.post('/api/cart', isAuthenticated, async (req, res) => {
  const { productId, quantity = 1, selectedOptions = '' } = req.body;
  if (!productId) return res.status(400).json({ message: 'Product is required.' });

  let cart = await prisma.cart.findUnique({ where: { userId: req.user.id } });
  if (!cart) {
    cart = await prisma.cart.create({ data: { userId: req.user.id } });
  }

  const existingItem = await prisma.cartItem.findFirst({
    where: { cartId: cart.id, productId, selectedOptions: selectedOptions || null },
  });

  if (existingItem) {
    const updatedItem = await prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + Number(quantity) },
      include: { product: true },
    });
    return res.json({ item: updatedItem });
  }

  const item = await prisma.cartItem.create({
    data: {
      cartId: cart.id,
      productId,
      quantity: Number(quantity),
      selectedOptions: selectedOptions || '',
    },
    include: { product: true },
  });

  res.status(201).json({ item });
});

app.put('/api/cart/:itemId', isAuthenticated, async (req, res) => {
  const { quantity } = req.body;
  const item = await prisma.cartItem.update({
    where: { id: req.params.itemId },
    data: { quantity: Number(quantity) },
    include: { product: true },
  });
  res.json({ item });
});

app.delete('/api/cart/:itemId', isAuthenticated, async (req, res) => {
  await prisma.cartItem.delete({ where: { id: req.params.itemId } });
  res.json({ success: true, message: 'Item removed from cart.' });
});

app.post('/api/coupons/validate', async (req, res) => {
  const { code, subtotal } = req.body;
  if (!code) return res.status(400).json({ message: 'Coupon code is required.' });

  const coupon = await prisma.coupon.findUnique({ where: { code: code.toUpperCase() } });
  if (!coupon) return res.status(404).json({ message: 'Invalid coupon code.' });
  if (!coupon.active) return res.status(400).json({ message: 'This coupon is no longer active.' });
  if (new Date(coupon.expiryDate) < new Date()) return res.status(400).json({ message: 'This coupon has expired.' });
  if (subtotal < coupon.minimumOrder) return res.status(400).json({ message: `Minimum order of ₦${coupon.minimumOrder.toLocaleString()} required.` });

  let discount = 0;
  if (coupon.discountType === 'PERCENTAGE') {
    discount = Math.round((subtotal * coupon.discountValue) / 100);
  } else {
    discount = coupon.discountValue;
  }

  res.json({ valid: true, coupon, discount });
});

app.post('/api/orders', isAuthenticated, async (req, res) => {
  try {
    const { items, address, paymentMethod = 'CASH_ON_DELIVERY', couponCode = null } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty.' });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { addresses: true },
    });

    let savedAddress;
    if (address) {
      savedAddress = await prisma.address.create({
        data: {
          userId: user.id,
          houseNumber: address.houseNumber || '',
          street: address.street || '',
          area: address.area || '',
          city: address.city || '',
          state: address.state || '',
          landmark: address.landmark || '',
          deliveryInstructions: address.deliveryInstructions || '',
        },
      });
    }

    const subtotal = items.reduce((total, item) => total + Number(item.product.price * item.quantity), 0);
    const orderTotals = await computeOrderTotals({ subtotal, city: address?.city || '', couponCode });
    const orderNumber = formatOrderNumber();

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: user.id,
        addressId: savedAddress?.id || null,
        subtotal,
        deliveryFee: orderTotals.deliveryFee,
        discount: orderTotals.discount,
        total: orderTotals.total,
        paymentStatus: paymentMethod === 'PAYSTACK' ? 'PENDING' : 'CASH_ON_DELIVERY',
        orderStatus: 'ORDER_RECEIVED',
        paymentReference: null,
        items: {
          create: items.map((item) => ({
            productId: item.product.id,
            productName: item.product.name,
            quantity: item.quantity,
            price: item.product.price,
            selectedOptions: item.selectedOptions || '',
          })),
        },
      },
      include: { items: true, address: true },
    });

    await prisma.cart.deleteMany({ where: { userId: user.id } });

    await prisma.notification.create({
      data: {
        userId: user.id,
        title: 'Order received',
        message: `Your order ${orderNumber} has been received and is being prepared.`,
      },
    });

    res.status(201).json({ order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Order creation failed.' });
  }
});

app.get('/api/orders', isAuthenticated, async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user.id },
    include: { items: true, address: true },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ orders });
});

app.get('/api/orders/:id', isAuthenticated, async (req, res) => {
  const order = await prisma.order.findUnique({
    where: { id: req.params.id },
    include: { items: true, address: true, user: true },
  });

  if (!order || (req.user.role !== 'ADMIN' && order.userId !== req.user.id)) {
    return res.status(404).json({ message: 'Order not found.' });
  }

  res.json({ order });
});

app.put('/api/orders/:id/status', isAuthenticated, isAdmin, async (req, res) => {
  const { status } = req.body;
  const validStatuses = ['ORDER_RECEIVED', 'ORDER_CONFIRMED', 'PREPARING_FOOD', 'READY_FOR_PICKUP', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid order status.' });
  }

  const order = await prisma.order.update({
    where: { id: req.params.id },
    data: { orderStatus: status },
    include: { items: true, user: true },
  });

  await prisma.notification.create({
    data: {
      userId: order.userId,
      title: 'Order status updated',
      message: `Your order ${order.orderNumber} is now ${status.replace(/_/g, ' ').toLowerCase()}.`,
    },
  });

  res.json({ order });
});

app.get('/api/products/:id/reviews', async (req, res) => {
  const reviews = await prisma.review.findMany({
    where: { productId: req.params.id },
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ reviews });
});

app.post('/api/products/:id/reviews', isAuthenticated, async (req, res) => {
  const { rating, comment, orderId } = req.body;
  const productId = req.params.id;

  const hasBought = await prisma.order.findFirst({
    where: {
      userId: req.user.id,
      items: { some: { productId } },
      ...(orderId ? { id: orderId } : {}),
    },
  });

  if (!hasBought) {
    return res.status(403).json({ message: 'You can only review products you have purchased.' });
  }

  const existingReview = await prisma.review.findFirst({
    where: { userId: req.user.id, productId, ...(orderId ? { orderId } : {}) },
  });

  if (existingReview) {
    return res.status(409).json({ message: 'You have already reviewed this product.' });
  }

  const review = await prisma.review.create({
    data: {
      userId: req.user.id,
      productId,
      orderId: orderId || hasBought.id,
      rating: Number(rating),
      comment: comment || '',
    },
    include: { user: { select: { name: true } } },
  });

  const allReviews = await prisma.review.findMany({ where: { productId } });
  const average = allReviews.reduce((sum, item) => sum + item.rating, 0) / allReviews.length;

  await prisma.product.update({
    where: { id: productId },
    data: {
      rating: Number(average.toFixed(1)),
      reviewCount: allReviews.length,
    },
  });

  res.status(201).json({ review });
});

app.get('/api/admin/dashboard', isAuthenticated, isAdmin, async (_req, res) => {
  const totalOrders = await prisma.order.count();
  const pendingOrders = await prisma.order.count({ where: { orderStatus: { not: 'DELIVERED' } } });
  const completedOrders = await prisma.order.count({ where: { orderStatus: 'DELIVERED' } });
  const customers = await prisma.user.count({ where: { role: 'CUSTOMER' } });
  const sales = await prisma.order.aggregate({ _sum: { total: true } });
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todaysSales = await prisma.order.aggregate({
    _sum: { total: true },
    where: { createdAt: { gte: today } },
  });

  const topProducts = await prisma.orderItem.groupBy({
    by: ['productName'],
    _sum: { quantity: true },
    orderBy: { _sum: { quantity: 'desc' } },
    take: 5,
  });

  res.json({
    stats: {
      totalSales: sales._sum.total || 0,
      todaysSales: todaysSales._sum.total || 0,
      totalOrders,
      pendingOrders,
      completedOrders,
      customers,
    },
    topProducts,
  });
});

app.get('/api/admin/orders', isAuthenticated, isAdmin, async (_req, res) => {
  const orders = await prisma.order.findMany({
    include: { items: true, user: { select: { name: true, phone: true, email: true } } },
    orderBy: { createdAt: 'desc' },
  });
  res.json({ orders });
});

app.get('/api/admin/customers', isAuthenticated, isAdmin, async (_req, res) => {
  const customers = await prisma.user.findMany({
    where: { role: 'CUSTOMER' },
    include: { orders: true },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ customers: customers.map((customer) => ({
    ...customer,
    totalSpending: customer.orders.reduce((sum, order) => sum + order.total, 0),
    orderCount: customer.orders.length,
  })) });
});

app.get('/api/admin/products', isAuthenticated, isAdmin, async (_req, res) => {
  const products = await prisma.product.findMany({ include: { category: true } });
  res.json({ products });
});

app.get('/api/admin/reviews', isAuthenticated, isAdmin, async (_req, res) => {
  const reviews = await prisma.review.findMany({
    include: { user: { select: { name: true } }, product: { select: { name: true } } },
    orderBy: { createdAt: 'desc' },
  });
  res.json({ reviews });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'An unexpected server error occurred.' });
});

async function main() {
  try {
    await prisma.$connect();
    app.listen(PORT, () => {
      console.log(`Backend running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { app, prisma };
