import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../data/products';
import { Star, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product }: { product: Product; key?: React.Key }) {
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    // Default to first size and color for quick add
    addToCart(product, product.sizes[0], product.colors[0], 1);
  };

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden mb-4">
        {product.isNew && (
          <div className="absolute top-3 left-3 bg-brand-black text-brand-white text-xs font-display uppercase tracking-widest px-2 py-1 z-10">
            New
          </div>
        )}
        {product.isLimited && (
          <div className="absolute top-3 left-3 bg-brand-accent text-brand-white text-xs font-display uppercase tracking-widest px-2 py-1 z-10">
            Limited
          </div>
        )}
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        {product.images[1] && (
          <img 
            src={product.images[1]} 
            alt={`${product.name} alternate`}
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            referrerPolicy="no-referrer"
          />
        )}
        
        {/* Quick Add Button */}
        <button 
          onClick={handleQuickAdd}
          className="absolute bottom-4 left-4 right-4 bg-brand-white/90 backdrop-blur text-brand-black py-3 font-display uppercase tracking-widest text-sm opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-brand-black hover:text-brand-white flex justify-center items-center gap-2"
        >
          <ShoppingBag size={16} />
          Quick Add
        </button>
      </div>
      
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="font-medium text-brand-black uppercase tracking-wide text-sm">{product.name}</h3>
          <span className="font-medium text-brand-black">${product.price}</span>
        </div>
        <div className="flex items-center text-xs text-gray-500 gap-1">
          <Star size={12} className="fill-current text-yellow-400" />
          <span>{product.rating}</span>
          <span>({product.reviews})</span>
        </div>
      </div>
    </Link>
  );
}
