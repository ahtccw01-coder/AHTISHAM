import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { products } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import { Filter, ChevronDown } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';

export default function Shop() {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Tees', 'Hoodies', 'Bottoms', 'Outerwear', 'Accessories'];

  useEffect(() => {
    if (category) {
      const matchedCategory = categories.find(c => c.toLowerCase() === category.toLowerCase());
      if (matchedCategory) {
        setActiveCategory(matchedCategory);
      } else if (category.toLowerCase() === 'new') {
        setActiveCategory('New');
      } else if (category.toLowerCase() === 'summer') {
        setActiveCategory('Summer');
      }
    } else {
      setActiveCategory('All');
    }
  }, [category]);

  const handleCategoryClick = (cat: string) => {
    if (cat === 'All') {
      navigate('/shop');
    } else {
      navigate(`/collections/${cat.toLowerCase()}`);
    }
  };

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : activeCategory === 'New'
      ? products.filter(p => p.isNew)
      : activeCategory === 'Summer'
        ? products.filter(p => p.category === 'Tees' || p.category === 'Bottoms')
        : products.filter(p => p.category === activeCategory);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-24 pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-5xl md:text-7xl font-display uppercase tracking-tight mb-4">
              {activeCategory === 'All' ? 'Shop All' : activeCategory}
            </h1>
            <p className="text-gray-500 max-w-xl">Premium streetwear built for the everyday hustle. Explore our latest drops and essential pieces.</p>
          </div>
          
          {/* Filters & Sort */}
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex items-center gap-2 border border-gray-200 px-4 py-2 text-sm font-medium uppercase tracking-wider hover:border-brand-black transition-colors flex-1 md:flex-none justify-center">
              <Filter size={16} /> Filter
            </button>
            <button className="flex items-center gap-2 border border-gray-200 px-4 py-2 text-sm font-medium uppercase tracking-wider hover:border-brand-black transition-colors flex-1 md:flex-none justify-center">
              Sort By <ChevronDown size={16} />
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto pb-4 mb-8 gap-4 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`px-6 py-2 text-sm font-display uppercase tracking-widest whitespace-nowrap transition-colors ${
                activeCategory === cat 
                  ? 'bg-brand-black text-brand-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
