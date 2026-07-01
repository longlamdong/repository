import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import News from './pages/News';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import AdminDashboard from './pages/AdminDashboard';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import './App.css';

function App() {
  // Persistence for Cart Items in local storage
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : [];
  });

  // Active view details modal product
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  // Cart operations
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const exist = prevItems.find((x) => x._id === product._id);
      if (exist) {
        // Cap quantity at stock level
        const nextQty = exist.qty + 1;
        if (nextQty > product.countInStock) {
          alert(`Đã đạt giới hạn số lượng trong kho của sản phẩm: ${product.name}`);
          return prevItems;
        }
        return prevItems.map((x) =>
          x._id === product._id ? { ...exist, qty: nextQty } : x
        );
      }
      return [...prevItems, { ...product, qty: 1 }];
    });
  };

  const handleUpdateQty = (productId, newQty) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === productId ? { ...item, qty: newQty } : item
      )
    );
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((x) => x._id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
        {/* Navigation Bar */}
        <Header cartCount={cartCount} />

        {/* Main Content Layout */}
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home onAddToCart={handleAddToCart} onViewDetail={setSelectedProduct} />} />
            <Route path="/products" element={<Products onAddToCart={handleAddToCart} onViewDetail={setSelectedProduct} />} />
            <Route path="/about" element={<About />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/cart"
              element={
                <Cart
                  cartItems={cartItems}
                  onUpdateQty={handleUpdateQty}
                  onRemoveFromCart={handleRemoveFromCart}
                  onClearCart={handleClearCart}
                />
              }
            />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>

        {/* Details Overlay Modal */}
        {selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
          />
        )}

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
