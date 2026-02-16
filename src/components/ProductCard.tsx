'use client';

import React from 'react';
import { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const colors = [
    'from-pink-500 to-yellow-500',
    'from-purple-500 to-pink-500',
    'from-blue-500 to-green-500',
    'from-yellow-500 to-red-500',
    'from-green-500 to-blue-500',
    'from-red-500 to-purple-500'
  ];
  
  const colorIndex = (product.id - 1) % colors.length;
  const gradientColor = colors[colorIndex];

  return (
    <div className="group relative perspective-1000">
      <div className="relative transform-gpu transition-all duration-500 group-hover:rotate-y-180 group-hover:scale-110" style={{ transformStyle: 'preserve-3d' }}>
        {/* Front */}
        <div className={`bg-gradient-to-br ${gradientColor} rounded-2xl overflow-hidden shadow-2xl hover:shadow-3d transition-all duration-500`}>
          <div className="relative h-64 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-150 group-hover:rotate-3"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
          
          <div className="p-6 relative">
            <div className="absolute -top-10 right-4 w-20 h-20 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-all duration-500 animate-float">
              <span className="text-white font-bold text-lg">Rs. {product.price}</span>
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors duration-300">
              {product.name}
            </h3>
            
            <p className="text-white/80 mb-4">{product.description}</p>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-white/60 bg-white/20 px-3 py-1 rounded-full">
                {product.category}
              </span>
              
              <button className="bg-white/20 hover:bg-white/30 text-white px-6 py-2 rounded-full transform hover:scale-110 hover:rotate-3 transition-all duration-300 group-hover:shadow-neon">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;