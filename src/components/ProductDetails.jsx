import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/Products';
import { useCart } from '../context/CartContext';
import { Star, ChevronLeft, ShoppingCart, ShieldCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <div className="p-20 text-center text-2xl font-bold">Product Not Found!</div>;

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12 animate-fade-in">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 mb-8 text-gray-500 hover:text-blue-600 font-bold">
        <ChevronLeft size={20} /> Back to Shop
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Product Image with Hover Zoom */}
        <div className="overflow-hidden rounded-3xl bg-white shadow-xl group">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        {/* Right: Info */}
        <div className="space-y-6">
          <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-black uppercase tracking-widest">
            {product.category}
          </span>
          <h1 className="text-5xl font-black text-gray-900 dark:text-white">{product.name}</h1>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-yellow-400 text-black px-3 py-1 rounded-lg font-bold">
              <Star size={18} fill="currentColor" /> {product.rating}
            </div>
            <span className="text-gray-400 font-medium">120+ Customer Reviews</span>
          </div>

          <p className="text-xl text-gray-500 leading-relaxed">
            This is a premium {product.name}. Designed for comfort and durability. 
            Experience high-quality materials and professional finish with ShopNext.
          </p>

          <div className="text-4xl font-black text-blue-600">${product.price}</div>

          <div className="flex gap-4 pt-6">
            <button 
              onClick={() => { addToCart(product); toast.success("Added to cart!"); }}
              className="flex-1 bg-blue-600 text-white py-5 rounded-2xl font-black text-xl hover:bg-black transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-100"
            >
              <ShoppingCart /> Add to Cart
            </button>
          </div>

          <div className="pt-8 border-t border-gray-100 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600 font-bold">
              <ShieldCheck className="text-green-500" /> Original Product
            </div>
            <div className="text-sm text-red-500 font-bold">🔥 Only 7 left in stock!</div>
          </div>
        </div>
      </div>
    </div>
  );
}