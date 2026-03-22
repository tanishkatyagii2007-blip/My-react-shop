import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, CheckCircle } from 'lucide-react';

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulator: 2 second ka delay real payment feel dene ke liye
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      clearCart();
      toast.success("Order Placed Successfully! 🎉");
    }, 2500);
  };

  if (orderComplete) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center p-8">
        <div className="bg-green-100 p-6 rounded-full mb-6">
          <CheckCircle size={80} className="text-green-600" />
        </div>
        <h1 className="text-4xl font-black mb-4">Order Confirmed!</h1>
        <p className="text-gray-500 mb-8 max-w-md">Aapka order successfully place ho gaya hai. Jald hi aapko tracking details mil jayengi.</p>
        <button onClick={() => navigate('/')} className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-black transition-all">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Left: Shipping & Payment Form */}
      <div className="space-y-8">
        <h2 className="text-3xl font-black">Checkout Details</h2>
        <form onSubmit={handlePayment} className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="flex items-center gap-2 font-bold mb-4 text-gray-700"><Truck size={20}/> Shipping Address</h3>
            <input required type="text" placeholder="Full Name" className="w-full p-4 mb-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500" />
            <textarea required placeholder="Full Address" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500" rows="3"></textarea>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="flex items-center gap-2 font-bold mb-4 text-gray-700"><CreditCard size={20}/> Payment (Simulator)</h3>
            <input required type="text" placeholder="Card Number (XXXX XXXX XXXX XXXX)" className="w-full p-4 mb-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500" />
            <div className="grid grid-cols-2 gap-3">
              <input required type="text" placeholder="MM/YY" className="p-4 bg-gray-50 rounded-xl border-none" />
              <input required type="password" placeholder="CVV" className="p-4 bg-gray-50 rounded-xl border-none" />
            </div>
          </div>

          <button 
            disabled={isProcessing || cartItems.length === 0}
            className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-blue-200 hover:bg-black transition-all disabled:bg-gray-300"
          >
            {isProcessing ? "Processing Payment..." : `Pay Now $${total}`}
          </button>
        </form>
      </div>

      {/* Right: Order Summary */}
      <div className="bg-gray-50 p-8 rounded-3xl h-fit sticky top-24">
        <h3 className="font-black text-xl mb-6">Order Summary</h3>
        {cartItems.map(item => (
          <div key={item.id} className="flex justify-between mb-4 pb-4 border-b border-gray-200">
            <span className="text-gray-600">{item.name}</span>
            <span className="font-bold">${item.price}</span>
          </div>
        ))}
        <div className="flex justify-between text-2xl font-black mt-6">
          <span>Total:</span>
          <span className="text-blue-600">${total}</span>
        </div>
      </div>
    </div>
  );
}