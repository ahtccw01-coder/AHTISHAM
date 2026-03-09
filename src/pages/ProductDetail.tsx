import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, ShieldCheck, Truck, RotateCcw, ChevronRight, ChevronLeft } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
      setCurrentImageIndex(0);
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-display uppercase tracking-tight">Product not found</h1>
        <Link to="/shop" className="mt-4 text-brand-accent hover:underline">Return to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex text-sm text-gray-500 mb-8 uppercase tracking-wider font-medium">
          <Link to="/" className="hover:text-brand-black transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:text-brand-black transition-colors">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-brand-black">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden group">
              <img 
                src={product.images[currentImageIndex]} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {product.images.length > 1 && (
                <>
                  <button 
                    onClick={() => setCurrentImageIndex(prev => (prev === 0 ? product.images.length - 1 : prev - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    onClick={() => setCurrentImageIndex(prev => (prev === product.images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`aspect-[3/4] bg-gray-100 overflow-hidden border-2 transition-colors ${currentImageIndex === idx ? 'border-brand-black' : 'border-transparent'}`}
                >
                  <img src={img} alt={`${product.name} thumbnail ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl font-medium">${product.price.toFixed(2)}</span>
                <div className="flex items-center text-sm text-gray-500 gap-1">
                  <div className="flex text-yellow-400">
                    {[...Array(Math.floor(product.rating))].map((_, i) => <Star key={i} size={16} className="fill-current" />)}
                  </div>
                  <span>{product.rating}</span>
                  <span className="underline cursor-pointer">({product.reviews} reviews)</span>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Variants */}
            <div className="space-y-6 mb-8">
              {/* Colors */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-display uppercase tracking-wider text-sm">Color: <span className="text-gray-500">{selectedColor}</span></span>
                </div>
                <div className="flex gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-12 h-12 rounded-full border-2 transition-all ${
                        selectedColor === color ? 'border-brand-black scale-110' : 'border-transparent hover:border-gray-300'
                      }`}
                      style={{ backgroundColor: color.toLowerCase().replace(' ', '') === 'white' ? '#f8f8f8' : color.toLowerCase().replace(' ', '') === 'washedblack' ? '#2d2d2d' : color.toLowerCase().replace(' ', '') }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-display uppercase tracking-wider text-sm">Size: <span className="text-gray-500">{selectedSize}</span></span>
                  <button className="text-xs font-medium uppercase tracking-wider text-gray-500 underline hover:text-brand-black transition-colors">Size Guide</button>
                </div>
                <div className="grid grid-cols-5 gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-sm font-display uppercase tracking-widest transition-colors border ${
                        selectedSize === size 
                          ? 'bg-brand-black text-brand-white border-brand-black' 
                          : 'bg-transparent text-brand-black border-gray-200 hover:border-brand-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="space-y-4 mb-8">
              {product.stock < 10 && (
                <p className="text-brand-accent text-sm font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                  Only {product.stock} left - selling fast!
                </p>
              )}
              <div className="flex gap-4">
                <div className="flex items-center border border-gray-200 w-32">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex-1 py-4 text-gray-500 hover:text-brand-black transition-colors"
                  >-</button>
                  <span className="flex-1 text-center font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex-1 py-4 text-gray-500 hover:text-brand-black transition-colors"
                  >+</button>
                </div>
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-brand-accent text-brand-white py-4 font-display uppercase tracking-widest text-lg hover:bg-brand-black transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-gray-200 mb-8">
              <div className="flex flex-col items-center text-center gap-2">
                <ShieldCheck size={24} className="text-gray-400" />
                <span className="text-xs font-medium uppercase tracking-wider text-gray-500">Secure Checkout</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={24} className="text-gray-400" />
                <span className="text-xs font-medium uppercase tracking-wider text-gray-500">Fast Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw size={24} className="text-gray-400" />
                <span className="text-xs font-medium uppercase tracking-wider text-gray-500">Easy Returns</span>
              </div>
            </div>

            {/* Details Accordion */}
            <div className="space-y-4">
              <div className="border-b border-gray-200 pb-4">
                <h3 className="font-display uppercase tracking-wider mb-4">Details & Features</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600 text-sm">
                  {product.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <h3 className="font-display uppercase tracking-wider mb-4 text-gray-400">Shipping & Returns</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <h2 className="text-3xl md:text-4xl font-display uppercase tracking-tight mb-12 text-center">Complete The Look</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
              {relatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
