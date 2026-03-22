import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProductDetails from './components/ProductDetails'; // Naya Page
import CheckoutPage from './pages/CheckoutPage';
import AdminPage from './pages/AdminPage';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'react-hot-toast';


function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <CartProvider>
      <div className={`${darkMode ? 'dark' : ''}`}>
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 dark:text-white transition-colors duration-300">
          <Router>
            <Toaster position="top-center" />
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </Router>
        </div>
      </div>
    </CartProvider>
  );
}

export default App;