
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';

import {
  WishlistProvider,
  useWishlist
} from './context/WishlistContext';

import {
  CartProvider,
  useCart
} from './context/CartContext';

import './App.css';

function Layout() {
  const { wishlist } = useWishlist();
  const { cartCount } = useCart();

  return (
    <div className="app">

      <div className="announcement">
        Complimentary shipping on orders above ₹2,499
      </div>

      <header className="navbar">

        <Link to="/" className="logo">
          SHOP<span>SPHERE.</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Collections</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">Our Story</Link>
        </nav>

        <div className="nav-actions">

          <Link to="/shop" aria-label="Search">
            ⌕
          </Link>

          <Link to="/wishlist" aria-label="Wishlist">
            ♡ <span>{wishlist.length}</span>
          </Link>

          <Link to="/cart" aria-label="Shopping bag">
            ♧ <span>{cartCount}</span>
          </Link>

        </div>

      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </main>

      <footer className="footer">

        <Link to="/" className="logo">
          SHOP<span>SPHERE.</span>
        </Link>

        <p>Thoughtful style. Timeless essentials.</p>

        <span>© 2027 SHOPSPHERE. ALL RIGHTS RESERVED.</span>

      </footer>

    </div>
  );
}

function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <BrowserRouter>
          <Layout />
        </BrowserRouter>
      </CartProvider>
    </WishlistProvider>
  );
}

export default App;
