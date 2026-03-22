import React, { useState, useEffect } from 'react';
import { products } from '../data/Products';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import { Search, ShoppingBag, ArrowUpDown } from 'lucide-react';

export default function HomePage() {
  const [category, setCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [isLoading, setIsLoading] = useState(true);

  // Fake Loading Effect
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, [category]);

  // --- Filter Logic ---
  let processed = products.filter((p) => {
    const matchesCategory = category === 'All' || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // --- Sorting Logic ---
  if (sortBy === 'lowToHigh') {
    processed.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'highToLow') {
    processed.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto min-h-screen">
      {/* Search Bar */}
      <div className="relative mb-10 max-w-xl mx-auto group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
        <input
          type="text"
          placeholder="Search items..."
          className="block w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-zinc-900 shadow-lg outline-none border-2 border-transparent focus:border-blue-500 dark:text-white"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Controls: Filter & Sort */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div className="flex gap-2 bg-gray-100 dark:bg-zinc-900 p-1.5 rounded-2xl overflow-x-auto max-w-full">
          {['All', 'Electronics', 'Fashion', 'Home'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2 rounded-xl font-bold transition-all whitespace-nowrap ${
                category === cat ? 'bg-white dark:bg-zinc-800 text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 px-4 py-2 rounded-xl shadow-sm border border-gray-100 dark:border-zinc-800">
          <ArrowUpDown size={18} className="text-gray-400" />
          <select 
            className="outline-none bg-transparent font-bold text-gray-600 dark:text-gray-300 cursor-pointer"
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default Sorting</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
        {isLoading ? (
          [...Array(8)].map((_, i) => <SkeletonCard key={i} />)
        ) : processed.length > 0 ? (
          processed.map((p) => <ProductCard key={p.id} product={p} />)
        ) : (
          <div className="col-span-full text-center py-20 text-gray-400">
            <ShoppingBag size={80} className="mx-auto mb-4 opacity-20" />
            <h2 className="text-2xl font-bold">No items found</h2>
          </div>
        )}
      </div>
    </div>
  );
}