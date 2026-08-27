const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  await prisma.notification.deleteMany();
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.productOption.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.address.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.deliverySettings.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123', 10);

  const admin = await prisma.user.create({
    data: {
      name: 'Cherry Admin',
      email: process.env.ADMIN_EMAIL || 'admin@cherryskitchen.com',
      phone: '+2348000000000',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  const categories = await Promise.all([
    prisma.category.create({ data: { name: 'Rice Meals', description: 'Comforting rice dishes', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80' } }),
    prisma.category.create({ data: { name: 'Chicken', description: 'Signature chicken meals', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80' } }),
    prisma.category.create({ data: { name: 'Fast Food', description: 'Quick bites and burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80' } }),
    prisma.category.create({ data: { name: 'Pasta', description: 'Creamy and savory pasta', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80' } }),
    prisma.category.create({ data: { name: 'Soups', description: 'Warm hearty soup bowls', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80' } }),
    prisma.category.create({ data: { name: 'Drinks', description: 'Fresh beverages and smoothies', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80' } }),
    prisma.category.create({ data: { name: 'Desserts', description: 'Sweet endings', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80' } }),
  ]);

  const riceMeals = categories[0];
  const chickenCategory = categories[1];
  const fastFood = categories[2];
  const pasta = categories[3];
  const soups = categories[4];
  const drinks = categories[5];
  const desserts = categories[6];

  const products = [
    { categoryId: riceMeals.id, name: 'Jollof Rice & Chicken', description: 'Spicy tomato rice with grilled chicken and plantain.', price: 8500, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80', ingredients: 'Jollof rice, chicken, peppers, plantain', available: true },
    { categoryId: riceMeals.id, name: 'Fried Rice & Chicken', description: 'Classic fried rice with juicy chicken pieces.', price: 8200, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80', ingredients: 'Rice, vegetables, chicken, seasoning', available: true },
    { categoryId: riceMeals.id, name: 'Coconut Rice', description: 'Rich coconut-infused rice served with stew.', price: 7800, image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80', ingredients: 'Coconut rice, chicken, sauce', available: true },
    { categoryId: chickenCategory.id, name: 'Grilled Chicken', description: 'Char-grilled chicken perfect with sides.', price: 6500, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=80', ingredients: 'Chicken, herbs, seasoning', available: true },
    { categoryId: chickenCategory.id, name: 'Spicy Chicken Wings', description: 'Crispy spicy wings tossed in sauce.', price: 5200, image: 'https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=900&q=80', ingredients: 'Chicken wings, pepper, spices', available: true },
    { categoryId: fastFood.id, name: 'Classic Beef Burger', description: 'Juicy beef burger with cheese and salad.', price: 4800, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80', ingredients: 'Beef, bun, lettuce, tomato', available: true },
    { categoryId: fastFood.id, name: 'Chicken Burger', description: 'Crunchy chicken burger with slaw.', price: 4600, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80', ingredients: 'Chicken fillet, bun, lettuce', available: true },
    { categoryId: pasta.id, name: 'Spaghetti Bolognese', description: 'Classic spaghetti topped with rich beef sauce.', price: 7000, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80', ingredients: 'Spaghetti, tomato sauce, beef', available: true },
    { categoryId: pasta.id, name: 'Creamy Pasta', description: 'Creamy sauce with herbs and parmesan.', price: 7200, image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=900&q=80', ingredients: 'Pasta, cream, herbs', available: true },
    { categoryId: soups.id, name: 'Egwusi Soup', description: 'Traditional Nigerian egusi soup with plenty of flavor.', price: 6100, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80', ingredients: 'Egwusi, leafy greens, meat', available: true },
    { categoryId: soups.id, name: 'Vegetable Soup', description: 'Healthy vegetable soup with assorted ingredients.', price: 5600, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80', ingredients: 'Vegetables, stock, assorted meat', available: true },
    { categoryId: drinks.id, name: 'Fruit Juice', description: 'Fresh fruit juice made daily.', price: 2200, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80', ingredients: 'Orange, pineapple, apple', available: true },
    { categoryId: drinks.id, name: 'Smoothies', description: 'Thick, cold smoothies blended to order.', price: 2600, image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=900&q=80', ingredients: 'Fruits, yogurt, ice', available: true },
    { categoryId: desserts.id, name: 'Chocolate Cake', description: 'Soft layered cake with rich cocoa glaze.', price: 3000, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80', ingredients: 'Flour, cocoa, butter, sugar', available: true },
    { categoryId: desserts.id, name: 'Ice Cream', description: 'Creamy vanilla ice cream with crunchy topping.', price: 2400, image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=900&q=80', ingredients: 'Cream, sugar, vanilla', available: true },
  ];

  for (const product of products) {
    await prisma.product.create({
      data: {
        ...product,
        rating: Number((Math.random() * 1.5 + 4.0).toFixed(1)),
        reviewCount: 15,
      },
    });
  }

  await prisma.coupon.create({
    data: {
      code: 'WELCOME10',
      discountType: 'PERCENTAGE',
      discountValue: 10,
      minimumOrder: 10000,
      expiryDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
      active: true,
    },
  });

  await prisma.deliverySettings.createMany({
    data: [
      { zoneName: 'Mainland Lagos', deliveryFee: 2000, freeDeliveryThreshold: 50000, estimatedMinutes: 35 },
      { zoneName: 'Island', deliveryFee: 3500, freeDeliveryThreshold: 50000, estimatedMinutes: 45 },
    ],
  });

  const customer = await prisma.user.create({
    data: {
      name: 'Jane Doe',
      email: 'customer@example.com',
      phone: '+2348123456789',
      password: await bcrypt.hash('Password123', 10),
      role: 'CUSTOMER',
    },
  });

  const rice = await prisma.product.findFirst({ where: { name: 'Jollof Rice & Chicken' } });
  await prisma.review.create({
    data: {
      userId: customer.id,
      productId: rice.id,
      rating: 5,
      comment: 'Freshly made and perfectly seasoned. Loved it!',
    },
  });

  await prisma.notification.create({
    data: {
      userId: customer.id,
      title: 'Welcome to Cherry’s Kitchen',
      message: 'Your first order is waiting for you.',
    },
  });

  console.log('Seed data created');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
