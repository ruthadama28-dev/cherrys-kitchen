import { BrowserRouter as Router, Routes, Route, Link, NavLink, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingCart,
  User,
  Search,
  Star,
  ArrowRight,
  Sparkles,
  LogOut,
  CreditCard,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  Clock,
  Truck,
  Send,
} from 'lucide-react';
import { useCart } from './context/CartContext';
import { apiRequest } from './services/api';
import jollofImage from './assets/jollof.jpg';
import friedImage from './assets/fried.jpg';
import noodlesImage from './assets/noodles.jpg';
import egwusiImage from './assets/egwusi.jpg';
import heroImage from './assets/hero.png';
import logoImage from './assets/logo.png';
import eweduImage from './assets/ewedu.jpg';
import okroImage from './assets/okro.jpg';
import beansImage from './assets/beans.jpg';
import goatImage from './assets/goat.jpg';
import spagImage from './assets/spag.jpg';
import edikaImage from './assets/edika.jpg';
import chickImage from './assets/chick.jpg';
import moimoiImage from './assets/moimoi.jpg';

const categories = [
  { name: 'Beans', emoji: '🥘' },
  { name: 'Rice', emoji: '🍚' },
  { name: 'Peppersoup', emoji: '🍗' },
  { name: 'Swallow', emoji: '🍲' },
  { name: 'Nigeria soup', emoji: '🥣' },
  { name: 'Pasta', emoji: '🍝' },
  { name: 'Snacks', emoji: '🥨' },
  { name: 'Drinks', emoji: '🥤' },
  { name: 'Others', emoji: '🍇' },
];

const money = (value) => `₦${Number(value || 0).toLocaleString()}`;

const getSavedAuth = () => {
  try {
    const stored = localStorage.getItem('cherrys-auth');
    return stored ? JSON.parse(stored) : { token: '', user: null };
  } catch {
    return { token: '', user: null };
  }
};

function LogoBrand({ compact = false }) {
  return (
    <div className={`brand-logo ${compact ? 'brand-logo-compact' : ''}`} aria-label="Cherry's Kitchen logo">
      <svg className="chef-hat" viewBox="0 0 420 230" role="img" aria-hidden="true">
        <path d="M58 154c0-46 30-94 82-120 31-16 63-20 99-20 55 0 106 27 136 73 19 30 26 68 23 104H58Z" fill="none" stroke="#f36a1d" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M100 150c26-37 52-56 92-56 52 0 80 39 94 74" fill="none" stroke="#f36a1d" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M72 164h270c-5 22-19 35-40 47-34 20-77 28-116 28-55 0-99-10-131-32-19-13-30-28-38-43Z" fill="none" stroke="#f36a1d" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M122 72c10 31 32 44 54 44" fill="none" stroke="#f36a1d" strokeWidth="12" strokeLinecap="round" />
        <path d="M201 55c8 20 25 29 47 29" fill="none" stroke="#f36a1d" strokeWidth="12" strokeLinecap="round" />
        <path d="M260 76c10 26 30 42 56 48" fill="none" stroke="#f36a1d" strokeWidth="12" strokeLinecap="round" />
      </svg>

      <div className="brand-copy logo-copy">
        <div className="brand-name logo-name">Cherry's</div>
        <div className="brand-sub logo-sub">KITCHEN</div>
        <div className="brand-tagline">DELICIOUS HOME FOOD</div>
      </div>
    </div>
  );
}

function HomePage() {
  const categories = [
    { name: 'Beans', icon: '🥘' },
    { name: 'Rice', icon: '🍚' },
    { name: 'Peppersoup', icon: '🍗' },
    { name: 'Swallow', icon: '🍲' },
    { name: 'Nigeria soup', icon: '🥣' },
    { name: 'Pasta', icon: '🍝' },
    { name: 'Snacks', icon: '🥨' },
    { name: 'Drinks', icon: '🥤' },
    { name: 'Others', icon: '🍇' },
  ];

  const meals = [
    { name: 'Jollof Rice & Chicken', price: 8500, image: jollofImage, tag: 'Best Seller', rating: 4.9 },
    { name: 'Fried Rice & Chicken', price: 7300, image: friedImage, tag: 'Best Seller', rating: 4.8 },
    { name: 'Ewedu Soup', price: 3200, image: eweduImage, tag: 'New', rating: 4.7 },
    { name: 'Spaghetti', price: 3000, image: spagImage, tag: 'Hot', rating: 4.8 },
    { name: 'Chicken Peppersoup (Spicy)', price: 2300, tag: 'Spicy', rating: 4.6, image: chickImage },
    { name: 'Egwusi Soup', price: 2800, image: egwusiImage, tag: 'Best Seller', rating: 4.9 },
  ];

  const steps = [
    { title: 'Choose Your Meal', text: 'Pick from our wide selection', icon: '🍽️' },
    { title: 'Add to Cart', text: 'Add your favorites to the cart', icon: '🛒' },
    { title: 'Enter Delivery Details', text: 'Provide your delivery information', icon: '📍' },
    { title: 'Place Your Order', text: 'Confirm and pay', icon: '🚚' },
    { title: 'Track Your Delivery', text: 'Track your order in real-time', icon: '✅' },
  ];

  return (
    <div className="homepage-shell">
      <div className="homepage-container">
        <div className="promo-bar">
          <div className="promo-left">
            <span><span className="inline-icon">📞</span> Call Us: +2347066532569</span>
            <span className="divider">|</span>
            <span><span className="inline-icon">✉️</span> Email: ruthadama762@gmail.com</span>
          </div>
          <div className="promo-offer">Special Offer: Free Delivery on orders over #10,000</div>
          <div className="promo-socials">
            <span>f</span>
            <span>◎</span>
            <span>◌</span>
          </div>
        </div>

        <header className="site-header">
          <LogoBrand compact />

          <nav className="main-nav">
            <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
            <NavLink to="/menu" className={({ isActive }) => isActive ? 'active' : ''}>Menu</NavLink>
            <NavLink to="/account" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink>
          </nav>

          <div className="header-actions">
            <button className="icon-btn" aria-label="Search"><Search size={18} /></button>
            <Link to="/cart" className="cart-btn" aria-label="Cart">
              <ShoppingCart size={18} />
              <span className="cart-count">3</span>
            </Link>
            <Link to="/account" className="login-btn">Login / Register</Link>
          </div>
        </header>

        <main className="main-content">
          <section className="hero-section">
            <div className="hero-text">
              <p className="eyebrow">Freshly Made. Deliciously Delivered.</p>
              <h1>Delicious Meals,<br />Delivered to Your Door.</h1>
              <p className="hero-copy">Order your favorite meals from Cherry's Kitchen and enjoy freshly prepared food wherever you are.</p>

              <div className="hero-buttons">
                <Link to="/menu" className="primary-btn">Order Now</Link>
                <Link to="/menu" className="secondary-btn">Explore Menu</Link>
              </div>

              <div className="feature-row">
                <div className="mini-feature"><span>🍲</span> Fast Delivery</div>
                <div className="mini-feature"><span>🥬</span> Fresh Ingredients</div>
                <div className="mini-feature"><span>💳</span> Secure Payment</div>
                <div className="mini-feature"><span>⏱️</span> 24/7 Support</div>
              </div>
            </div>

            <div className="hero-image-wrap">
              <img src={logoImage} alt="Cherry's Kitchen logo" />
            </div>
          </section>

          <section className="category-section">
            <div className="section-header-row">
              <h2>Shop by Category</h2>
              <Link to="/menu">View All Categories <ArrowRight size={14} /></Link>
            </div>

            <div className="category-grid">
              {categories.map((item) => (
                <div key={item.name} className="category-card">
                  <div className="category-icon">{item.icon}</div>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="menu-section">
            <div className="section-header-row">
              <h2>Popular Meals</h2>
              <Link to="/menu">View All Meals <ArrowRight size={14} /></Link>
            </div>

            <div className="meal-grid">
              {meals.map((meal) => (
                <article key={meal.name} className="meal-card">
                  <div className="meal-image-wrap">
                    <img src={meal.image} alt={meal.name} />
                    <span className="meal-badge">{meal.tag}</span>
                  </div>
                  <div className="meal-body">
                    <h3>{meal.name}</h3>
                    <div className="meal-meta">
                      <span className="price">N{meal.price.toLocaleString()}</span>
                      <span className="rating"><Star size={14} fill="currentColor" /> {meal.rating}</span>
                    </div>
                    <button className="add-to-cart">Add to Cart <span>+</span></button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="steps-section">
            <h2>How It Works</h2>
            <div className="steps-grid">
              {steps.map((step, index) => (
                <div key={step.title} className="step-card">
                  <div className="step-icon">{step.icon}</div>
                  <div className="step-number">{index + 1}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <div className="cta-strip">
          <span>Hungry? Your meal is just a few clicks away.</span>
          <Link to="/menu" className="cta-button">Order Now <ArrowRight size={16} /></Link>
        </div>

        <footer className="site-footer">
          <div className="footer-brand-block">
            <LogoBrand compact />
            <p>Freshly Made.<br />Deliciously Delivered.</p>
          </div>

          <div className="footer-block">
            <h4>Contact Us</h4>
            <p>📍 02 Love Street, Liberty Estate, Command road Ipaja</p>
            <p>📞 +2347066532569</p>
            <p>✉️ ruthadama762@gmail.com</p>
          </div>

          <div className="footer-block">
            <h4>Opening Hours</h4>
            <p>Monday - Friday: 9:00 AM - 8:00 PM</p>
            <p>Saturday: 10:00 AM - 8:00 PM</p>
          </div>

          <div className="footer-block">
            <h4>Quick Links</h4>
            <ul>
              <li>Home</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div className="footer-block newsletter-block">
            <h4>Newsletter</h4>
            <p>Subscribe to get updates on new meals and special offers.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button>→</button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function MenuPage() {
  const { addToCart } = useCart();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [sort, setSort] = useState('Popular');

  const categoryList = [
    { name: 'All Categories', count: 56 },
    { name: 'Rice Meals', count: 12 },
    { name: 'Peppersoup', count: 8 },
    { name: 'Beans', count: 6 },
    { name: 'Pasta', count: 5 },
    { name: 'Soups', count: 6 },
    { name: 'Snacks', count: 7 },
    { name: 'Drinks', count: 6 },
    { name: 'Fruits', count: 4 },
  ];

  const productList = [
    { id: 1, name: 'Jollof Rice & Chicken', description: 'Smoky jollof rice served with grilled chicken and plantain.', price: 3500, category: 'Rice Meals', rating: 4.6, reviews: 124, image: jollofImage },
    { id: 2, name: 'Fried Rice & Chicken', description: 'Delicious fried rice with mixed veggies and grilled chicken.', price: 3700, category: 'Rice Meals', rating: 4.5, reviews: 95, image: friedImage },
    { id: 3, name: 'Beans', description: 'Beans and Plantain', price: 3200, category: 'Beans', rating: 4.7, reviews: 76, image: beansImage },
    { id: 4, name: 'Spaghetti', description: 'Classic spaghetti.', price: 3000, category: 'Pasta', rating: 4.6, reviews: 68, image: spagImage },
    { id: 5, name: 'Noodles', description: 'Classic spaghetti in rich bolognese sauce.', price: 3000, category: 'Pasta', rating: 4.6, reviews: 68, image: noodlesImage },
    { id: 6, name: 'Goat Meat', description: 'Tender goat meat stew.', price: 2800, category: 'Peppersoup', rating: 4.5, reviews: 54, image: goatImage },
    { id: 7, name: 'Egwusi Soup', description: 'Flavourful egusi soup with assorted meats.', price: 2800, category: 'Soups', rating: 4.8, reviews: 54, image: egwusiImage },
    { id: 8, name: 'Ewedu Soup', description: 'Aromatic ewedu soup with assorted meats.', price: 2800, category: 'Soups', rating: 4.4, reviews: 37, image: eweduImage },
    { id: 9, name: 'Edikang Ikong Soup', description: 'Edikang Ikong Soup', price: 2300, category: 'Soups', rating: 4.6, reviews: 59, image: edikaImage },
    { id: 10, name: 'Moi Moi', description: 'Steamed bean pudding made from ground peeled beans.', price: 2800, category: 'Snacks', rating: 4.6, reviews: 32, image: moimoiImage },
    { id: 11, name: 'Chicken Peppersoup (Spicy)', description: 'Spicy and flavorful chicken pieces in a spicy peppersoup.', price: 2300, category: 'Chicken', rating: 4.6, reviews: 59, image: chickImage },
    { id: 12, name: 'Okro Soup', description: 'Delicious okro soup with assorted meats.', price: 2800, category: 'Soups', rating: 4.6, reviews: 32, image: okroImage },
  ];

  const visibleProducts = productList.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) || product.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All Categories' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...visibleProducts].sort((a, b) => {
    if (sort === 'Rating') return b.rating - a.rating;
    if (sort === 'Price: High to Low') return b.price - a.price;
    if (sort === 'Price: Low to High') return a.price - b.price;
    return b.reviews - a.reviews;
  });

  return (
    <div className="menu-page-shell">
      <div className="promo-bar">
        <div className="promo-left">
          <span><span className="inline-icon">🚚</span> Free delivery on all orders above N10,000</span>
        </div>
        <div className="promo-offer">Open: Mon - Sun 8:00 AM - 10:00 PM</div>
        <div className="promo-socials">
          <span>f</span>
          <span>◎</span>
          <span>◌</span>
        </div>
      </div>

      <header className="site-header">
        <LogoBrand compact />

        <nav className="main-nav">
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/menu" className={({ isActive }) => isActive ? 'active' : ''}>Menu</NavLink>
          <NavLink to="/account" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink>
        </nav>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Search"><Search size={18} /></button>
          <Link to="/cart" className="cart-btn" aria-label="Cart">
            <ShoppingCart size={18} />
            <span className="cart-count">4</span>
          </Link>
          <div className="user-pill">
            <div className="user-avatar">H</div>
            <span>Hi, Sarah</span>
          </div>
        </div>
      </header>

      <main className="menu-layout">
        <aside className="menu-sidebar">
          <h3>Categories</h3>
          <ul className="category-list">
            {categoryList.map((item) => (
              <li key={item.name}>
                <button
                  type="button"
                  className={category === item.name ? 'active' : ''}
                  onClick={() => setCategory(item.name)}
                >
                  <span className="category-label-wrap">
                    <span className="category-icon-mini">{item.name === 'All Categories' ? '☰' : item.name === 'Rice Meals' ? '🍲' : item.name === 'Chicken' ? '🍗' : item.name === 'Fast Food' ? '🍔' : item.name === 'Pasta' ? '🍝' : item.name === 'Soups' ? '🥣' : item.name === 'Snacks' ? '🥨' : item.name === 'Drinks' ? '🥤' : '🍇'}</span>
                    <span>{item.name}</span>
                  </span>
                  <span className="count-badge">{item.count}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="filter-block">
            <h4>Filter</h4>
            <div className="filter-group">
              <label>Price Range</label>
              <div className="price-range">
                <span>N500</span>
                <span>N10,000+</span>
              </div>
            </div>
            <div className="filter-group">
              <label>Availability</label>
              <div className="check-row"><input type="checkbox" defaultChecked /> <span>Available (52)</span></div>
              <div className="check-row"><input type="checkbox" /> <span>Unavailable (4)</span></div>
            </div>
            <div className="filter-group">
              <label>Rating</label>
              <div className="check-row"><input type="checkbox" /> <span>★★★★★ (28)</span></div>
              <div className="check-row"><input type="checkbox" /> <span>★★★★☆ &amp; up (40)</span></div>
              <div className="check-row"><input type="checkbox" /> <span>★★★☆☆ &amp; up (50)</span></div>
              <div className="check-row"><input type="checkbox" /> <span>★★☆☆☆ &amp; up (60)</span></div>
            </div>
            <button type="button" className="clear-filters">Clear Filters</button>
          </div>
        </aside>

        <section className="menu-content">
          <div className="menu-breadcrumb">Home <span>›</span> Menu</div>

          <div className="menu-toolbar">
            <h1>Our Menu</h1>
            <div className="toolbar-controls">
              <div className="search-box">
                <Search size={18} />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search for meals..." />
              </div>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="All Categories">All Categories</option>
                <option value="Rice Meals">Rice Meals</option>
                <option value="Chicken">Chicken</option>
                <option value="Fast Food">Fast Food</option>
                <option value="Pasta">Pasta</option>
                <option value="Soups">Soups</option>
                <option value="Snacks">Snacks</option>
                <option value="Drinks">Drinks</option>
              </select>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="Popular">Sort by: Popular</option>
                <option value="Rating">Rating</option>
                <option value="Price: High to Low">Price: High to Low</option>
                <option value="Price: Low to High">Price: Low to High</option>
              </select>
              <button type="button" className="filter-action">Filter</button>
            </div>
          </div>

          <div className="results-count">Showing 1-12 of 56 meals</div>

          <div className="menu-grid">
            {sortedProducts.map((product) => (
              <article key={product.id} className="menu-product-card">
                <div className="product-image-wrap">
                  <span className="product-tag">Popular</span>
                  <button type="button" className="wishlist-btn" aria-label="Add to favorites">♡</button>
                  <img src={product.image} alt={product.name} />
                </div>

                <div className="product-content">
                  <h2>{product.name}</h2>
                  <div className="product-rating-line">
                    <span className="stars">★</span>
                    <span>{product.rating.toFixed(1)} ({product.reviews})</span>
                  </div>
                  <p>{product.description}</p>
                  <div className="product-footer">
                    <span className="price">{money(product.price)}</span>
                    <button type="button" className="mini-add" onClick={() => addToCart(product, 1)}>
                      Add to Cart
                      <span>+</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="pagination">
            <button type="button" className="page-arrow">‹</button>
            <button type="button" className="page-number active">1</button>
            <button type="button" className="page-number">2</button>
            <button type="button" className="page-number">3</button>
            <button type="button" className="page-number">4</button>
            <button type="button" className="page-number">5</button>
            <button type="button" className="page-arrow">›</button>
          </div>
        </section>
      </main>
    </div>
  );
}

function CartPage() {
  const { cart, updateQuantity, removeFromCart, subtotal, deliveryFee, discount, total, clearCart } = useCart();

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black text-gray-900 mb-8">Your cart</h1>
      {cart.length === 0 ? (
        <div className="bg-white rounded-3xl border border-orange-100 p-10 text-center">
          <div className="text-5xl mb-5">🛒</div>
          <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
          <p className="text-gray-600 mt-2">Add your favorite meals to get started.</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1.5fr_0.8fr] gap-8">
          <div className="bg-white rounded-3xl border border-orange-100 overflow-hidden">
            {cart.map((item) => (
              <div key={item.id + item.selectedOptions} className="flex gap-4 p-4 border-b border-orange-100 items-center">
                <img src={item.image} alt={item.name} className="w-24 h-24 rounded-2xl object-cover" />
                <div className="flex-1">
                  <div className="font-bold text-lg text-gray-900">{item.name}</div>
                  <div className="text-sm text-gray-500">{item.selectedOptions || 'No extras selected'}</div>
                </div>
                <div className="flex items-center border border-orange-200 rounded-full">
                  <button onClick={() => updateQuantity(item.id, -1)} className="w-9 h-9 text-lg">−</button>
                  <span className="w-10 text-center font-semibold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="w-9 h-9 text-lg">+</button>
                </div>
                <div className="w-28 text-right font-bold text-gray-900">{money(item.price * item.quantity)}</div>
                <button onClick={() => removeFromCart(item.id)} className="text-red-500 font-semibold">Remove</button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-orange-100 p-6 h-fit">
            <div className="text-xl font-bold text-gray-900 mb-5">Order Summary</div>
            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="flex justify-between"><span>Delivery Fee</span><span>{money(deliveryFee)}</span></div>
              <div className="flex justify-between"><span>Discount</span><span>-{money(discount)}</span></div>
              <div className="border-t border-orange-100 pt-3 flex justify-between text-lg font-black text-gray-900"><span>Total</span><span>{money(total)}</span></div>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <Link to="/checkout" className="bg-orange-500 text-white text-center py-3 rounded-full font-semibold">Proceed to Checkout</Link>
              <button onClick={clearCart} className="border border-red-200 text-red-500 py-3 rounded-full font-semibold">Clear Cart</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AccountPage({ auth, setAuth }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [verificationStep, setVerificationStep] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [activeEmail, setActiveEmail] = useState('');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!auth.token || !auth.user) return;

    async function loadOrders() {
      try {
        const data = await apiRequest('/orders', {}, auth.token);
        setOrders(data.orders || []);
      } catch (error) {
        console.error(error);
      }
    }

    loadOrders();
  }, [auth]);

  const finalizeAuth = (nextAuth, successMessage) => {
    setAuth(nextAuth);
    localStorage.setItem('cherrys-auth', JSON.stringify(nextAuth));
    setMessage(successMessage);
    setForm({ name: '', email: '', password: '', phone: '' });
    setVerificationStep(false);
    setVerificationCode('');
    setActiveEmail('');
    setMode('login');
    navigate('/account');
  };

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleVerifyCode = async () => {
    if (!activeEmail || !verificationCode.trim()) {
      setMessage('Please enter the 6-digit code sent to your email.');
      return;
    }

    try {
      const data = await apiRequest('/auth/verify-code', {
        method: 'POST',
        body: JSON.stringify({ email: activeEmail, code: verificationCode.trim() }),
      });
      finalizeAuth({ token: data.token, user: data.user }, data.message || 'Email verified successfully.');
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleSocialLogin = async (provider) => {
    try {
      const socialEmail = `${provider.toLowerCase()}-${Date.now()}@local.demo`;
      const data = await apiRequest('/auth/social-login', {
        method: 'POST',
        body: JSON.stringify({ provider, email: socialEmail, name: `${provider} User` }),
      });
      finalizeAuth({ token: data.token, user: data.user }, data.message || `${provider} login successful.`);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const payload = mode === 'login' ? { email: form.email, password: form.password } : form;
      const data = await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (data.requiresVerification) {
        setActiveEmail(data.email || form.email);
        setVerificationStep(true);
        setMessage(data.message || 'Verification code sent.');
        return;
      }

      finalizeAuth({ token: data.token, user: data.user }, mode === 'login' ? 'Welcome back!' : 'Account created successfully.');
    } catch (error) {
      const msg = error.message || '';
      if (msg.toLowerCase().includes('verify') || msg.toLowerCase().includes('verification')) {
        setActiveEmail(form.email);
        setVerificationStep(true);
      }
      setMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    const cleared = { token: '', user: null };
    setAuth(cleared);
    localStorage.setItem('cherrys-auth', JSON.stringify(cleared));
    setOrders([]);
    navigate('/');
  };

  if (!auth.token || !auth.user) {
    return (
      <div className="auth-page-shell">
        <header className="site-header auth-header">
          <LogoBrand compact />

          <nav className="main-nav">
            <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
            <NavLink to="/menu" className={({ isActive }) => isActive ? 'active' : ''}>Menu</NavLink>
            <NavLink to="/cart" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink>
            <NavLink to="/checkout" className={({ isActive }) => isActive ? 'active' : ''}>Reviews</NavLink>
            <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink>
          </nav>

          <div className="header-actions">
            <button className="icon-btn" aria-label="Search"><Search size={18} /></button>
            <Link to="/cart" className="cart-btn" aria-label="Cart">
              <ShoppingCart size={18} />
              <span className="cart-count">3</span>
            </Link>
            <Link to="/account" className="login-btn">Log In / Register</Link>
          </div>
        </header>

        <main className="auth-layout">
          <div className="auth-hero-panel">
            <div className="auth-hero-content">
              <span className="welcome-to">Welcome to</span>
              <h1>Cherry's<br />Kitchen</h1>
            </div>

            <div className="auth-feature-list">
              <div className="auth-feature-item">
                <span className="feature-icon">🚚</span>
                <div>
                  <strong>Fast &amp; Reliable Delivery</strong>
                  <small>Hot meals delivered to your door</small>
                </div>
              </div>
              <div className="auth-feature-item">
                <span className="feature-icon">🎉</span>
                <div>
                  <strong>Exclusive Offers</strong>
                  <small>Get access to special deals</small>
                </div>
              </div>
              <div className="auth-feature-item">
                <span className="feature-icon">🔒</span>
                <div>
                  <strong>Secure &amp; Safe</strong>
                  <small>Your data is always protected</small>
                </div>
              </div>
            </div>

            <div className="auth-btm-signin">
              Already have an account? <Link to="/account" onClick={() => setMode('login')}>Login <ArrowRight size={16} /></Link>
            </div>
          </div>

          <div className="auth-card">
            <div className="auth-tabs">
              <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Login</button>
              <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {mode === 'login' ? (
                <>
                  <h2>Welcome back!</h2>
                  <p>Login to continue to your account</p>
                </>
              ) : (
                <>
                  <h2>Create account</h2>
                  <p>Register to start ordering your favorite meals</p>
                </>
              )}

              {mode === 'register' && (
                <label className="field-wrap">
                  <span className="field-label">Full Name</span>
                  <div className="field-box">
                    <User size={16} className="field-icon" />
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Enter your full name" required />
                  </div>
                </label>
              )}

              <label className="field-wrap">
                <span className="field-label">Email Address</span>
                <div className="field-box">
                  <Mail size={16} className="field-icon" />
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter your email address" required />
                </div>
              </label>

              {mode === 'register' && (
                <label className="field-wrap">
                  <span className="field-label">Phone Number</span>
                  <div className="field-box">
                    <Phone size={16} className="field-icon" />
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="Enter your phone number" />
                  </div>
                </label>
              )}

              <label className="field-wrap">
                <div className="field-head-row">
                  <span className="field-label">Password</span>
                  {mode === 'login' && <Link to="/account" className="forgot-link">Forgot password?</Link>}
                </div>
                <div className="field-box">
                  <ShieldCheck size={16} className="field-icon" />
                  <input name="password" type="password" value={form.password} onChange={handleChange} placeholder={mode === 'login' ? 'Enter your password' : 'Create a password'} required />
                </div>
              </label>

              {mode === 'login' && (
                <label className="remember-row">
                  <input type="checkbox" defaultChecked />
                  <span>Remember me</span>
                </label>
              )}

              {verificationStep && (
                <div className="field-wrap">
                  <span className="field-label">Verification code</span>
                  <div className="field-box">
                    <ShieldCheck size={16} className="field-icon" />
                    <input value={verificationCode} onChange={(event) => setVerificationCode(event.target.value)} placeholder="Enter the 6-digit code" maxLength={6} />
                  </div>
                  <button type="button" className="auth-submit-btn" style={{ marginTop: '12px' }} onClick={handleVerifyCode}>
                    Verify code and continue
                  </button>
                </div>
              )}

              {message && <div className="auth-message">{message}</div>}

              {!verificationStep && (
                <button type="submit" disabled={loading} className="auth-submit-btn">
                  {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}
                </button>
              )}

              <div className="divider-row"><span>or continue with</span></div>

              <div className="social-auth">
                <button type="button" className="social-btn google-btn" onClick={() => handleSocialLogin('Google')}>
                  <span className="social-mark">G</span> Continue with Google
                </button>
                <button type="button" className="social-btn facebook-btn" onClick={() => handleSocialLogin('Facebook')}>
                  <span className="social-mark">f</span> Continue with Facebook
                </button>
              </div>

              <div className="switch-note">
                {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
                <button type="button" className="switch-link" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
                  {mode === 'login' ? 'Register' : 'Login'} <ArrowRight size={15} />
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <div className="text-orange-600 font-semibold uppercase tracking-[0.2em] text-xs">Account portal</div>
          <h1 className="text-4xl font-black text-gray-900 mt-2">Hello, {auth.user.name}</h1>
        </div>
        <button onClick={handleLogout} className="inline-flex items-center gap-2 border border-red-200 text-red-500 px-4 py-2 rounded-full font-semibold"><LogOut size={16} /> Log out</button>
      </div>

      <div className="grid lg:grid-cols-[0.9fr_1.5fr] gap-8">
        <div className="bg-white rounded-3xl border border-orange-100 p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-orange-100 text-orange-700 text-2xl font-black flex items-center justify-center">
              {auth.user.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div>
              <div className="text-sm text-gray-500">Profile</div>
              <div className="text-xl font-black text-gray-900">{auth.user.name}</div>
            </div>
          </div>
          <div className="space-y-3">
            <div><span className="block text-xs uppercase text-gray-400">Email</span><span className="font-semibold text-gray-900">{auth.user.email}</span></div>
            <div><span className="block text-xs uppercase text-gray-400">Phone</span><span className="font-semibold text-gray-900">{auth.user.phone || 'Not provided'}</span></div>
            <div><span className="block text-xs uppercase text-gray-400">Role</span><span className="font-semibold text-gray-900">{auth.user.role}</span></div>
          </div>

          <div className="mt-6 space-y-3">
            <Link to="/menu" className="block text-center bg-orange-500 text-white py-3 rounded-full font-semibold">Browse menu</Link>
            <Link to="/checkout" className="block text-center border border-orange-200 text-orange-700 py-3 rounded-full font-semibold">Proceed to checkout</Link>
            {auth.user.role === 'ADMIN' && <Link to="/admin" className="block text-center bg-gray-900 text-white py-3 rounded-full font-semibold">Admin dashboard</Link>}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-3xl border border-orange-100 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-black text-gray-900">Recent orders</h2>
              <Link to="/menu" className="text-orange-600 font-semibold">Order again</Link>
            </div>

            {orders.length === 0 ? (
              <div className="border border-dashed border-orange-200 rounded-2xl p-6 text-center text-gray-600">
                No orders yet. Start with your favorite meal.
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border border-orange-100 rounded-2xl p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <div className="font-bold text-gray-900">{order.orderNumber}</div>
                        <div className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</div>
                      </div>
                      <span className="bg-orange-50 text-orange-700 text-xs font-semibold px-2.5 py-1 rounded-full">{order.orderStatus}</span>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
                      <span>{order.items.length} item(s)</span>
                      <span className="font-bold text-gray-900">{money(order.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl border border-orange-100 p-6 shadow-sm">
            <h2 className="text-2xl font-black text-gray-900 mb-4">Account summary</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-orange-50 rounded-2xl p-4">
                <div className="text-sm text-gray-500">Saved meals</div>
                <div className="mt-2 text-2xl font-black text-gray-900">{Math.max(orders.length * 2, 3)}</div>
              </div>
              <div className="bg-orange-50 rounded-2xl p-4">
                <div className="text-sm text-gray-500">Last order</div>
                <div className="mt-2 text-lg font-black text-gray-900">{orders[0] ? new Date(orders[0].createdAt).toLocaleDateString() : '—'}</div>
              </div>
              <div className="bg-orange-50 rounded-2xl p-4">
                <div className="text-sm text-gray-500">Status</div>
                <div className="mt-2 text-lg font-black text-gray-900">Active</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckoutPage({ auth }) {
  const navigate = useNavigate();
  const { cart, clearCart, subtotal, deliveryFee, discount, total } = useCart();
  const [address, setAddress] = useState({ houseNumber: '', street: '', area: '', city: 'Lagos', state: 'Lagos', landmark: '', deliveryInstructions: '' });
  const [couponCode, setCouponCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('CASH_ON_DELIVERY');
  const [couponMessage, setCouponMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const applyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponMessage('Please enter a coupon code.');
      return;
    }

    try {
      const data = await apiRequest('/coupons/validate', {
        method: 'POST',
        body: JSON.stringify({ code: couponCode, subtotal }),
      }, auth.token);
      setCouponMessage(`Coupon applied: -${money(data.discount)}`);
    } catch (error) {
      setCouponMessage(error.message);
    }
  };

  const handlePlaceOrder = async (event) => {
    event.preventDefault();

    if (!auth.token) {
      navigate('/account');
      return;
    }

    if (!cart.length) {
      navigate('/menu');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        items: cart.map((item) => ({
          product: { id: item.id, name: item.name, price: item.price },
          quantity: item.quantity,
          selectedOptions: item.selectedOptions || '',
        })),
        address,
        couponCode: couponCode.trim() || null,
        paymentMethod,
      };

      await apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
      }, auth.token);

      clearCart();
      navigate('/account');
    } catch (error) {
      setCouponMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!cart.length) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-black text-gray-900">Your cart is empty</h1>
        <p className="text-gray-600 mt-3">Add a few delicious meals before checkout.</p>
        <Link to="/menu" className="mt-6 inline-block bg-orange-500 text-white px-6 py-3 rounded-full font-semibold">Browse menu</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black text-gray-900 mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8">
        <form onSubmit={handlePlaceOrder} className="bg-white rounded-3xl border border-orange-100 p-6 shadow-sm space-y-5">
          <div>
            <div className="text-lg font-bold text-gray-900 mb-3">Delivery Address</div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input value={address.houseNumber} onChange={(e) => setAddress((current) => ({ ...current, houseNumber: e.target.value }))} placeholder="House No." className="border border-orange-200 rounded-2xl px-4 py-3" required />
              <input value={address.street} onChange={(e) => setAddress((current) => ({ ...current, street: e.target.value }))} placeholder="Street" className="border border-orange-200 rounded-2xl px-4 py-3" required />
              <input value={address.area} onChange={(e) => setAddress((current) => ({ ...current, area: e.target.value }))} placeholder="Area" className="border border-orange-200 rounded-2xl px-4 py-3" required />
              <input value={address.city} onChange={(e) => setAddress((current) => ({ ...current, city: e.target.value }))} placeholder="City" className="border border-orange-200 rounded-2xl px-4 py-3" required />
              <input value={address.state} onChange={(e) => setAddress((current) => ({ ...current, state: e.target.value }))} placeholder="State" className="border border-orange-200 rounded-2xl px-4 py-3" required />
              <input value={address.landmark} onChange={(e) => setAddress((current) => ({ ...current, landmark: e.target.value }))} placeholder="Landmark" className="border border-orange-200 rounded-2xl px-4 py-3" />
            </div>
            <textarea value={address.deliveryInstructions} onChange={(e) => setAddress((current) => ({ ...current, deliveryInstructions: e.target.value }))} placeholder="Delivery instructions" className="mt-4 w-full border border-orange-200 rounded-2xl px-4 py-3 min-h-[90px]" />
          </div>

          <div>
            <div className="text-lg font-bold text-gray-900 mb-3">Payment</div>
            <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="w-full border border-orange-200 rounded-2xl px-4 py-3">
              <option value="CASH_ON_DELIVERY">Cash on Delivery</option>
              <option value="PAYSTACK">Pay with Paystack</option>
            </select>
          </div>

          <div>
            <div className="text-lg font-bold text-gray-900 mb-3">Coupon</div>
            <div className="flex gap-3">
              <input value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="Enter coupon code" className="flex-1 border border-orange-200 rounded-2xl px-4 py-3" />
              <button type="button" onClick={applyCoupon} className="bg-orange-100 text-orange-700 rounded-2xl px-4 py-3 font-semibold">Apply</button>
            </div>
            {couponMessage && <div className="mt-2 text-sm text-gray-600">{couponMessage}</div>}
          </div>

          <button type="submit" disabled={loading} className="w-full bg-orange-500 text-white py-3 rounded-full font-semibold disabled:opacity-60">{loading ? 'Placing order...' : 'Place order'}</button>
        </form>

        <div className="bg-white rounded-3xl border border-orange-100 p-6 shadow-sm h-fit">
          <div className="text-xl font-bold text-gray-900 mb-4">Order Summary</div>
          <div className="space-y-3 text-gray-700">
            {cart.map((item) => (
              <div key={item.id + item.selectedOptions} className="flex justify-between gap-3">
                <div>
                  <div className="font-medium text-gray-900">{item.name}</div>
                  <div className="text-xs text-gray-500">Qty: {item.quantity}</div>
                </div>
                <div>{money(item.price * item.quantity)}</div>
              </div>
            ))}
            <div className="border-t border-orange-100 pt-3 space-y-2">
              <div className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>{money(deliveryFee)}</span></div>
              <div className="flex justify-between"><span>Discount</span><span>-{money(discount)}</span></div>
              <div className="flex justify-between text-lg font-black text-gray-900"><span>Total</span><span>{money(total)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminPage({ auth }) {
  const [dashboard, setDashboard] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!auth.token || auth.user?.role !== 'ADMIN') return;

    async function load() {
      try {
        const stats = await apiRequest('/admin/dashboard', {}, auth.token);
        const orderData = await apiRequest('/admin/orders', {}, auth.token);
        setDashboard(stats);
        setOrders(orderData.orders || []);
      } catch (error) {
        console.error(error);
      }
    }

    load();
  }, [auth]);

  const updateStatus = async (orderId, status) => {
    try {
      const data = await apiRequest(`/orders/${orderId}/status`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      }, auth.token);

      setOrders((current) => current.map((order) => order.id === orderId ? data.order : order));
    } catch (error) {
      console.error(error);
    }
  };

  if (!auth.token || auth.user?.role !== 'ADMIN') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-black text-gray-900">Admin access required</h1>
        <p className="text-gray-600 mt-3">Log in with an administrator account to view the dashboard.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black text-gray-900 mb-8">Admin dashboard</h1>
      {dashboard && (
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-3xl border border-orange-100 p-5"><div className="text-sm text-gray-500">Total sales</div><div className="text-2xl font-black text-gray-900 mt-2">{money(dashboard.stats.totalSales)}</div></div>
          <div className="bg-white rounded-3xl border border-orange-100 p-5"><div className="text-sm text-gray-500">Orders</div><div className="text-2xl font-black text-gray-900 mt-2">{dashboard.stats.totalOrders}</div></div>
          <div className="bg-white rounded-3xl border border-orange-100 p-5"><div className="text-sm text-gray-500">Pending</div><div className="text-2xl font-black text-gray-900 mt-2">{dashboard.stats.pendingOrders}</div></div>
          <div className="bg-white rounded-3xl border border-orange-100 p-5"><div className="text-sm text-gray-500">Customers</div><div className="text-2xl font-black text-gray-900 mt-2">{dashboard.stats.customers}</div></div>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-orange-100 p-6 shadow-sm">
        <h2 className="text-2xl font-black text-gray-900 mb-5">Live orders</h2>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border border-orange-100 rounded-2xl p-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                <div>
                  <div className="font-bold text-gray-900">{order.user?.name || 'Customer'} • {order.orderNumber}</div>
                  <div className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="font-bold text-gray-900">{money(order.total)}</div>
                  <select value={order.orderStatus} onChange={(event) => updateStatus(order.id, event.target.value)} className="border border-orange-200 rounded-full px-3 py-2 text-sm">
                    <option value="ORDER_RECEIVED">Order received</option>
                    <option value="ORDER_CONFIRMED">Confirmed</option>
                    <option value="PREPARING_FOOD">Preparing</option>
                    <option value="READY_FOR_PICKUP">Ready for pickup</option>
                    <option value="OUT_FOR_DELIVERY">Out for delivery</option>
                    <option value="DELIVERED">Delivered</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="contact-page-shell">
      <div className="promo-bar">
        <div className="promo-left">
          <span><span className="inline-icon">🚚</span> Free delivery on all orders above N10,000</span>
        </div>
        <div className="promo-offer">Open: Mon - Sun 8:00 AM - 10:00 PM</div>
        <div className="promo-socials">
          <span>f</span>
          <span>◎</span>
          <span>◌</span>
        </div>
      </div>

      <header className="site-header">
        <LogoBrand compact />

        <nav className="main-nav">
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
          <NavLink to="/menu" className={({ isActive }) => isActive ? 'active' : ''}>Menu</NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink>
          <NavLink to="/checkout" className={({ isActive }) => isActive ? 'active' : ''}>Reviews</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink>
        </nav>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Search"><Search size={18} /></button>
          <Link to="/cart" className="cart-btn" aria-label="Cart">
            <ShoppingCart size={18} />
            <span className="cart-count">3</span>
          </Link>
          <Link to="/account" className="login-btn">Log In / Register</Link>
        </div>
      </header>

      <main className="contact-hero-wrap">
        <section className="contact-hero">
          <div className="contact-hero-overlay" />
          <div className="contact-hero-content">
            <h1>Contact Us</h1>
            <div className="contact-breadcrumb">Home <span>›</span> Contact</div>
          </div>
        </section>

        <section className="contact-main">
          <aside className="contact-info-card">
            <h2>Get In Touch</h2>

            <div className="info-item">
              <div className="info-icon"><MapPin size={18} /></div>
              <div>
                <h3>Address</h3>
                <p>12 Admiralty Way, Lekki Phase 1,<br />Lagos, Nigeria.</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon"><Phone size={18} /></div>
              <div>
                <h3>Phone</h3>
                <p>+234 801 234 5678<br />+234 901 234 5678</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon"><Mail size={18} /></div>
              <div>
                <h3>Email</h3>
                <p>hello@cherryskitchen.com<br />info@cherryskitchen.com</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon"><Clock size={18} /></div>
              <div>
                <h3>Opening Hours</h3>
                <p>Monday - Sunday<br />8:00 AM - 10:00 PM</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon"><Truck size={18} /></div>
              <div>
                <h3>Delivery Hours</h3>
                <p>Monday - Saturday<br />8:00 AM - 9:30 PM</p>
              </div>
            </div>
          </aside>

          <div className="contact-map-card">
            <div className="map-header">
              <h3>We're Here</h3>
              <div className="map-quote">To Serve You Better!</div>
            </div>

            <div className="map-image-box">
              <div className="map-plate">
                <div className="food-bowl" />
              </div>
              <div className="support-badge">
                <div className="support-icon"><Phone size={18} /></div>
                <div>
                  <div className="support-number">24/7 Customer Support</div>
                  <div className="support-sub">Always here when you need us.</div>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form">
            <h3>Send Us a Message</h3>
            <p>Fill out the form below and we'll get back to you as soon as possible.</p>

            <div className="form-row two-col">
              <label className="input-wrap">
                <span className="field-icon"><User size={16} /></span>
                <input type="text" placeholder="Your Name" />
              </label>

              <label className="input-wrap">
                <span className="field-icon"><Mail size={16} /></span>
                <input type="email" placeholder="Your Email" />
              </label>
            </div>

            <label className="input-wrap full-width">
              <span className="field-icon"><Mail size={16} /></span>
              <input type="text" placeholder="Subject" />
            </label>

            <label className="textarea-wrap">
              <span className="field-icon"><Mail size={16} /></span>
              <textarea placeholder="Your Message" rows="5" />
            </label>

            <button type="submit" className="submit-btn">
              <Send size={16} />
              Send Message
            </button>
          </form>
        </section>
      </main>

      <footer className="site-footer contact-footer">
        <div className="footer-brand-block">
          <LogoBrand compact />
          <p>Freshly Made.<br />Deliciously Delivered.</p>
          <div className="social-list">
            <span>f</span>
            <span>◎</span>
            <span>◌</span>
          </div>
        </div>

        <div className="footer-block">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Menu</li>
            <li>About Us</li>
            <li>Reviews</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div className="footer-block">
          <h4>Customer Service</h4>
          <ul>
            <li>FAQs</li>
            <li>Delivery Information</li>
            <li>Returns &amp; Refunds</li>
            <li>Terms &amp; Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-block">
          <h4>Our Location</h4>
          <p>12 Admiralty Way, Lekki Phase 1,<br />Lagos, Nigeria.</p>
          <p>+234 801 234 5678<br />+234 901 234 5678</p>
          <p>hello@cherryskitchen.com</p>
        </div>

        <div className="footer-block newsletter-block">
          <p>Get updates on new meals and special offers.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button>→</button>
          </div>
        </div>
      </footer>

      <div className="copyright-row">© 2026 Cherry's Kitchen, All Rights Reserved.</div>
    </div>
  );
}

function AppShell() {
  const { cart } = useCart();
  const [auth, setAuth] = useState(getSavedAuth);

  useEffect(() => {
    localStorage.setItem('cherrys-auth', JSON.stringify(auth));
  }, [auth]);

  return (
    <Router>
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage auth={auth} />} />
          <Route path="/account" element={<AccountPage auth={auth} setAuth={setAuth} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage auth={auth} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default AppShell;
