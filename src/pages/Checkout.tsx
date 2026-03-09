import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, CreditCard, Lock } from 'lucide-react';

export default function Checkout() {
  const { items, cartTotal, cartCount, setIsCartOpen } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      alert('Order placed successfully! This is a demo.');
      navigate('/');
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24 pb-24">
        <h1 className="text-4xl font-display uppercase tracking-tight mb-4">Your cart is empty</h1>
        <Link to="/shop" className="text-brand-accent hover:underline uppercase tracking-wider font-medium">Return to Shop</Link>
      </div>
    );
  }

  const shipping = cartTotal > 150 ? 0 : 15;
  const total = cartTotal + shipping;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gray-50 pt-24 pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Checkout Form */}
          <div className="flex-1 lg:w-2/3">
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-gray-500 hover:text-brand-black transition-colors mb-8">
              <ArrowLeft size={16} /> Back to Shop
            </Link>
            
            <h1 className="text-4xl font-display uppercase tracking-tight mb-8">Checkout</h1>
            
            <form onSubmit={handlePlaceOrder} className="space-y-12">
              {/* Express Checkout */}
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h2 className="text-lg font-display uppercase tracking-wider mb-4 text-center text-gray-500">Express Checkout</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button type="button" className="flex-1 bg-black text-white py-3 rounded-md font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" viewBox="0 0 384 512" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
                    Pay
                  </button>
                  <button type="button" className="flex-1 bg-[#4285F4] text-white py-3 rounded-md font-medium hover:bg-[#3367D6] transition-colors flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" viewBox="0 0 488 512" fill="currentColor"><path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"/></svg>
                    Pay
                  </button>
                </div>
                <div className="relative mt-8 mb-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500 uppercase tracking-wider font-medium">Or pay with card</span>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 space-y-4">
                <h2 className="text-xl font-display uppercase tracking-wider mb-4">Contact Information</h2>
                <div className="grid grid-cols-1 gap-4">
                  <input type="email" placeholder="Email address" className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent" required />
                  <label className="flex items-center gap-2 text-sm text-gray-600">
                    <input type="checkbox" className="rounded border-gray-300 text-brand-black focus:ring-brand-black" />
                    Email me with news and offers
                  </label>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 space-y-4">
                <h2 className="text-xl font-display uppercase tracking-wider mb-4">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="First name" className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent" required />
                  <input type="text" placeholder="Last name" className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent" required />
                  <input type="text" placeholder="Address" className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent md:col-span-2" required />
                  <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent md:col-span-2" />
                  <input type="text" placeholder="City" className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent" required />
                  <div className="grid grid-cols-2 gap-4">
                    <select className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent bg-white" required>
                      <option value="">State</option>
                      <option value="CA">CA</option>
                      <option value="NY">NY</option>
                      <option value="TX">TX</option>
                    </select>
                    <input type="text" placeholder="ZIP code" className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent" required />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 space-y-4">
                <h2 className="text-xl font-display uppercase tracking-wider mb-4 flex items-center gap-2">
                  Payment <Lock size={16} className="text-gray-400" />
                </h2>
                <p className="text-sm text-gray-500 mb-4">All transactions are secure and encrypted.</p>
                <div className="border border-gray-300 rounded-md p-4 space-y-4 bg-gray-50">
                  <div className="flex items-center gap-2 mb-2">
                    <CreditCard size={20} className="text-gray-600" />
                    <span className="font-medium">Credit Card</span>
                  </div>
                  <input type="text" placeholder="Card number" className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent bg-white" required />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Expiration date (MM/YY)" className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent bg-white" required />
                    <input type="text" placeholder="Security code" className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent bg-white" required />
                  </div>
                  <input type="text" placeholder="Name on card" className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-black focus:border-transparent bg-white" required />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full bg-brand-accent text-brand-white py-5 font-display uppercase tracking-widest text-xl hover:bg-brand-black transition-colors disabled:opacity-70 flex justify-center items-center gap-2"
              >
                {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-display uppercase tracking-wider mb-6">Order Summary ({cartCount})</h2>
              
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={item.cartId} className="flex gap-4">
                    <div className="w-16 h-20 bg-gray-100 rounded overflow-hidden flex-shrink-0 relative">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold z-10">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <h3 className="font-medium text-sm line-clamp-1">{item.name}</h3>
                      <p className="text-gray-500 text-xs mt-1">{item.selectedColor} / {item.selectedSize}</p>
                      <p className="font-medium text-sm mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-brand-accent">Spend ${(150 - cartTotal).toFixed(2)} more for free shipping!</p>
                )}
              </div>

              <div className="border-t border-gray-200 pt-4 flex justify-between items-end">
                <span className="font-display uppercase tracking-wider text-xl">Total</span>
                <div className="text-right">
                  <span className="text-xs text-gray-500 mr-2">USD</span>
                  <span className="font-display text-2xl">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-500">
                <ShieldCheck size={16} className="text-green-500" />
                <span>Secure Checkout powered by Stripe</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
