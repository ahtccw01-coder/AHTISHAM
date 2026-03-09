import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, CheckCircle, ArrowRight, Instagram } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import { products } from '../data/products';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/streetwear1/1920/1080" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display text-brand-white uppercase tracking-tight leading-none mb-6"
          >
            Premium Streetwear Built for Everyday Hustle
          </motion.h1>
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/shop" 
              className="bg-brand-accent text-brand-white px-8 py-4 font-display uppercase tracking-widest text-lg hover:bg-brand-white hover:text-brand-black transition-colors w-full sm:w-auto"
            >
              Shop New Drop
            </Link>
            <Link 
              to="/collections" 
              className="bg-transparent border-2 border-brand-white text-brand-white px-8 py-4 font-display uppercase tracking-widest text-lg hover:bg-brand-white hover:text-brand-black transition-colors w-full sm:w-auto"
            >
              View Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Social Proof */}
      <section className="bg-brand-black text-brand-white py-6 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-medium uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <div className="flex text-brand-accent">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-current" />)}
            </div>
            <span>4.8/5 from 2,300 customers</span>
          </div>
          <div className="flex items-center gap-2">
            <Instagram size={16} />
            <span>Seen on Instagram & TikTok</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle size={16} className="text-brand-accent" />
            <span>10k+ customers worldwide</span>
          </div>
        </div>
      </section>

      {/* 3. Featured Products */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight">Best Sellers</h2>
          <Link to="/shop" className="hidden sm:flex items-center gap-2 font-medium uppercase tracking-wider text-sm hover:text-brand-accent transition-colors">
            Shop All <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-12 text-center sm:hidden">
          <Link to="/shop" className="inline-flex items-center gap-2 font-medium uppercase tracking-wider text-sm hover:text-brand-accent transition-colors">
            Shop All <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* 4. Collection Highlights */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/collections/tees" className="group relative aspect-square md:aspect-[4/3] overflow-hidden bg-gray-100">
            <img 
              src="https://picsum.photos/seed/collection1/1200/900" 
              alt="Oversized Tees" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-brand-white p-6 text-center">
              <h3 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-4">Oversized Tees</h3>
              <span className="bg-brand-white text-brand-black px-6 py-3 font-display uppercase tracking-widest text-sm hover:bg-brand-accent hover:text-brand-white transition-colors">
                Shop Now
              </span>
            </div>
          </Link>
          <div className="grid grid-rows-2 gap-6">
            <Link to="/collections/hoodies" className="group relative overflow-hidden bg-gray-100">
              <img 
                src="https://picsum.photos/seed/collection2/800/600" 
                alt="Hoodies" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-brand-white p-6 text-center">
                <h3 className="text-3xl font-display uppercase tracking-tight mb-4">Hoodies</h3>
                <span className="bg-brand-white text-brand-black px-6 py-2 font-display uppercase tracking-widest text-xs hover:bg-brand-accent hover:text-brand-white transition-colors">
                  Shop Now
                </span>
              </div>
            </Link>
            <Link to="/collections/summer" className="group relative overflow-hidden bg-gray-100">
              <img 
                src="https://picsum.photos/seed/collection3/800/600" 
                alt="Summer Drop" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-brand-white p-6 text-center">
                <h3 className="text-3xl font-display uppercase tracking-tight mb-4">Summer Drop</h3>
                <span className="bg-brand-white text-brand-black px-6 py-2 font-display uppercase tracking-widest text-xs hover:bg-brand-accent hover:text-brand-white transition-colors">
                  Shop Now
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Benefits / USP */}
      <section className="bg-brand-beige py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-brand-black text-brand-white rounded-full flex items-center justify-center">
                <CheckCircle size={24} />
              </div>
              <h4 className="font-display uppercase tracking-wider text-lg">Premium Cotton</h4>
              <p className="text-gray-600 text-sm">Heavyweight fabrics built to last.</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-brand-black text-brand-white rounded-full flex items-center justify-center">
                <CheckCircle size={24} />
              </div>
              <h4 className="font-display uppercase tracking-wider text-lg">30-Day Returns</h4>
              <p className="text-gray-600 text-sm">Easy, hassle-free returns policy.</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-brand-black text-brand-white rounded-full flex items-center justify-center">
                <CheckCircle size={24} />
              </div>
              <h4 className="font-display uppercase tracking-wider text-lg">Fast Shipping</h4>
              <p className="text-gray-600 text-sm">Free shipping on orders over $150.</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-brand-black text-brand-white rounded-full flex items-center justify-center">
                <CheckCircle size={24} />
              </div>
              <h4 className="font-display uppercase tracking-wider text-lg">Limited Drops</h4>
              <p className="text-gray-600 text-sm">Exclusive pieces, once they're gone, they're gone.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Lifestyle Banner */}
      <section className="relative py-32 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/lifestyle1/1920/800" 
            alt="Lifestyle Banner" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-display text-brand-white uppercase tracking-tight leading-none mb-6">
            Wear Confidence.
            <br />
            Designed for the Streets.
          </h2>
          <Link 
            to="/about" 
            className="inline-block bg-brand-white text-brand-black px-8 py-4 font-display uppercase tracking-widest text-lg hover:bg-brand-accent hover:text-brand-white transition-colors mt-8"
          >
            Our Story
          </Link>
        </div>
      </section>

      {/* 7. Customer Reviews */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight text-center mb-16">What They Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Alex M.", text: "The quality of the oversized tee is insane. Best fit I've found.", rating: 5 },
            { name: "Jordan K.", text: "Shipping was fast and the hoodie is incredibly heavy and warm. 10/10.", rating: 5 },
            { name: "Sam T.", text: "Love the minimalist design. It's my new go-to everyday wear.", rating: 4 }
          ].map((review, i) => (
            <div key={i} className="bg-gray-50 p-8 rounded-lg">
              <div className="flex text-brand-accent mb-4">
                {[...Array(review.rating)].map((_, j) => <Star key={j} size={16} className="fill-current" />)}
              </div>
              <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
              <p className="font-display uppercase tracking-wider text-sm">{review.name}</p>
              <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                <CheckCircle size={12} className="text-green-500" /> Verified Buyer
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Email Capture */}
      <section className="bg-brand-black text-brand-white py-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight mb-6">Get 10% Off Your First Order</h2>
          <p className="text-gray-400 mb-10">Join the club for exclusive drops, early access, and insider news.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-transparent border border-gray-600 px-6 py-4 text-brand-white focus:outline-none focus:border-brand-accent transition-colors placeholder:text-gray-500"
              required
            />
            <button 
              type="submit" 
              className="bg-brand-accent text-brand-white px-8 py-4 font-display uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </motion.div>
  );
}
