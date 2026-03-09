import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-brand-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Mobile Menu Button */}
          <div className="flex-1 flex items-center md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 -ml-2 text-brand-black hover:text-brand-accent transition-colors"
            >
              <Menu size={24} />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex flex-1 space-x-8">
            <Link to="/shop" className="text-sm font-medium hover:text-brand-accent transition-colors uppercase tracking-wider">Shop</Link>
            <Link to="/collections" className="text-sm font-medium hover:text-brand-accent transition-colors uppercase tracking-wider">Collections</Link>
            <Link to="/about" className="text-sm font-medium hover:text-brand-accent transition-colors uppercase tracking-wider">About</Link>
          </nav>

          {/* Logo */}
          <div className="flex-1 flex justify-center">
            <Link to="/" className="text-3xl font-display tracking-widest text-brand-black">
              URBAN<span className="text-brand-accent">THREAD</span>
            </Link>
          </div>

          {/* Icons */}
          <div className="flex-1 flex items-center justify-end space-x-4">
            <button className="p-2 text-brand-black hover:text-brand-accent transition-colors hidden sm:block">
              <Search size={20} />
            </button>
            <button className="p-2 text-brand-black hover:text-brand-accent transition-colors hidden sm:block">
              <User size={20} />
            </button>
            <button 
              className="p-2 text-brand-black hover:text-brand-accent transition-colors relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-accent text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-brand-white z-50 shadow-xl flex flex-col md:hidden"
            >
              <div className="p-4 flex justify-between items-center border-b border-gray-100">
                <span className="text-2xl font-display tracking-widest">MENU</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col p-4 space-y-6 mt-4">
                <Link to="/" className="text-xl font-display uppercase tracking-wide hover:text-brand-accent">Home</Link>
                <Link to="/shop" className="text-xl font-display uppercase tracking-wide hover:text-brand-accent">Shop All</Link>
                <Link to="/collections" className="text-xl font-display uppercase tracking-wide hover:text-brand-accent">Collections</Link>
                <Link to="/about" className="text-xl font-display uppercase tracking-wide hover:text-brand-accent">About Us</Link>
              </div>
              <div className="mt-auto p-4 border-t border-gray-100 flex space-x-4">
                <button className="flex items-center space-x-2 text-sm font-medium uppercase tracking-wider">
                  <User size={18} />
                  <span>Account</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
