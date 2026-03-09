import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-brand-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-display tracking-widest text-brand-white block">
              URBAN<span className="text-brand-accent">THREAD</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Premium streetwear built for the everyday hustle. Designed for the streets, made for comfort.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-white transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-display text-lg mb-6 uppercase tracking-wider">Shop</h4>
            <ul className="space-y-4">
              <li><Link to="/shop" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">All Products</Link></li>
              <li><Link to="/collections/tees" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">Oversized Tees</Link></li>
              <li><Link to="/collections/hoodies" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">Hoodies</Link></li>
              <li><Link to="/collections/bottoms" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">Bottoms</Link></li>
              <li><Link to="/collections/new" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-display text-lg mb-6 uppercase tracking-wider">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/faq" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">FAQ</Link></li>
              <li><Link to="/shipping" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">Shipping & Returns</Link></li>
              <li><Link to="/size-guide" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">Size Guide</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">Contact Us</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-lg mb-6 uppercase tracking-wider">Join The Club</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe for 10% off your first order, exclusive drops, and insider news.</p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="w-full bg-transparent border-b border-gray-600 py-2 pl-0 pr-10 text-brand-white focus:outline-none focus:border-brand-accent transition-colors placeholder:text-gray-500 text-sm"
                  required
                />
                <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-accent transition-colors">
                  <ArrowRight size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} UrbanThread. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="hover:text-brand-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-brand-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
