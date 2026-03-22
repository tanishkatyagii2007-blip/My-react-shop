import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { toast } from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="group bg-white dark:bg-zinc-900 rounded-3xl p-5 hover:shadow-2xl transition-all duration-500 h-full flex flex-col border border-gray-50 dark:border-zinc-800 relative overflow-hidden">
      
      {/* Badge for High Rating */}
      {product.rating >= 4.5 && (
        <span className="absolute top-4 left-4 bg-yellow-400 text-black text-[10px] font-black px-3 py-1 rounded-full z-10 shadow-sm">
          BEST SELLER
        </span>
      )}

      {/* Product Image Link */}
      <Link to={`/product/${product.id}`} className="block aspect-square overflow-hidden rounded-2xl bg-gray-50 dark:bg-zinc-800 mb-6">
        <img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </Link>

      <div className="flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.id}`}>
            <h3 className="font-black text-xl text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-lg">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-bold text-yellow-700 dark:text-yellow-400">{product.rating}</span>
          </div>
        </div>

        <p className="text-sm font-bold text-gray-400 mb-6 uppercase tracking-wide">
          {product.category}
        </p>
        
        <div className="flex items-center justify-between mt-auto bg-gray-50 dark:bg-zinc-800/50 p-3 rounded-2xl">
          <span className="text-2xl font-black text-blue-600">${product.price}</span>
          <button 
            onClick={() => {
              addToCart(product);
              toast.success(`${product.name} added! 🛒`, {
                style: { borderRadius: '15px', background: '#333', color: '#fff' }
              });
            }}
            className="bg-blue-600 text-white p-3 rounded-xl hover:bg-black dark:hover:bg-blue-500 transition-all active:scale-90 shadow-lg shadow-blue-200 dark:shadow-none"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}