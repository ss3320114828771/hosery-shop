'use client';

import React, { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/constants';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Premium', 'Luxury', 'Exclusive', 'Special', 'Deluxe', 'Ultimate'];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-12">
          <span className="gradient-text animate-rainbow">Our Products</span>
        </h1>
        
        {/* Category Filters */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {categories.map((category, index) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold text-lg transform hover:scale-110 transition-all duration-300 animate-float ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                  : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-lg'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <span className="text-6xl mb-4 inline-block">😢</span>
            <p className="text-2xl text-white/80">No products found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}