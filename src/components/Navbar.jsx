import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Sun, Moon, ShoppingBag } from 'lucide-react'; // Saare icons import karein
import { useCart } from '../context/CartContext';

export default function Navbar({ darkMode, setDarkMode }) {
  const { totalItems } = useCart();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-gray-100 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <ShoppingBag className="text-white" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter dark:text-white">
            Shop<span className="text-blue-600">Next</span>
          </span>
        </Link>

        {/* Icons Section */}
        <div className="flex items-center gap-3 md:gap-6">
          
          {/* 1. DARK MODE TOGGLE (Yahan place kiya hai) */}
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className="p-2.5 rounded-2xl bg-gray-50 dark:bg-zinc-900 text-gray-500 dark:text-yellow-400 hover:scale-110 transition-all border border-transparent dark:border-zinc-800"
          >
            {darkMode ? <Sun size={22} /> : <Moon size={22} />}
          </button>

          {/* 2. USER PROFILE */}
          <Link to="/admin" className="p-2.5 rounded-2xl text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-all">
            <User size={22} />
          </Link>

          {/* 3. CART BUTTON */}
          <Link to="/checkout" className="relative p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 group transition-all">
            <ShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full border-2 border-white dark:border-zinc-950">
                {totalItems}
              </span>
            )}
          </Link>
          
        </div>
      </div>
    </nav>
  );
}