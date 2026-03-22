import React, { useState } from 'react';
import { products as initialProducts } from '../data/Products';
import { toast } from 'react-hot-toast';

export default function AdminPage() {
  const [productList, setProductList] = useState(initialProducts);
  const [newItem, setNewItem] = useState({ name: '', price: '', category: 'Fashion', image: '' });

  const addProduct = (e) => {
    e.preventDefault();
    const productToAdd = { ...newItem, id: Date.now(), rating: 5.0, price: Number(newItem.price) };
    setProductList([productToAdd, ...productList]);
    toast.success("Product Added to Dashboard!");
    setNewItem({ name: '', price: '', category: 'Fashion', image: '' });
  };

  const deleteProduct = (id) => {
    setProductList(productList.filter(p => p.id !== id));
    toast.error("Product Removed");
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-black mb-10">Admin Dashboard ⚒️</h1>
      
      {/* Add Product Form */}
      <form onSubmit={addProduct} className="bg-white p-8 rounded-3xl shadow-xl mb-12 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-sm font-bold mb-2">Product Name</label>
          <input required value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} className="w-full p-3 bg-gray-50 rounded-xl border-none" />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">Price ($)</label>
          <input required type="number" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} className="w-full p-3 bg-gray-50 rounded-xl border-none" />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">Category</label>
          <select value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} className="w-full p-3 bg-gray-50 rounded-xl border-none">
            <option>Fashion</option>
            <option>Electronics</option>
            <option>Home</option>
          </select>
        </div>
        <button className="bg-black text-white p-4 rounded-xl font-bold hover:bg-blue-600 transition-all">Add Product</button>
      </form>

      {/* Product List */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 font-black">Product</th>
              <th className="p-4 font-black">Category</th>
              <th className="p-4 font-black">Price</th>
              <th className="p-4 font-black">Action</th>
            </tr>
          </thead>
          <tbody>
            {productList.map(p => (
              <tr key={p.id} className="border-t border-gray-50">
                <td className="p-4 font-bold">{p.name}</td>
                <td className="p-4 text-gray-500">{p.category}</td>
                <td className="p-4 font-black text-blue-600">${p.price}</td>
                <td className="p-4">
                  <button onClick={() => deleteProduct(p.id)} className="text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}