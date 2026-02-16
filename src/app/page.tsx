'use client';

import React, { useEffect, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import GradientButton from '@/components/GradientButton';
import { products } from '@/lib/constants';
import { ownerInfo } from '@/lib/constants';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fixed background elements - random nahi, fixed values
  const backgroundElements = [
    { left: '10%', top: '20%', width: '200px', height: '200px', delay: '0s', duration: '8s', gradient: '45deg, #ff6b6b, #4ecdc4' },
    { left: '70%', top: '30%', width: '150px', height: '150px', delay: '1s', duration: '10s', gradient: '90deg, #a8e6cf, #d4a5a5' },
    { left: '30%', top: '70%', width: '250px', height: '250px', delay: '2s', duration: '12s', gradient: '180deg, #ffd3b5, #ff8c8c' },
    { left: '80%', top: '80%', width: '180px', height: '180px', delay: '3s', duration: '9s', gradient: '270deg, #96ceb4, #ffeead' },
    { left: '40%', top: '40%', width: '300px', height: '300px', delay: '4s', duration: '15s', gradient: '120deg, #ff9a9e, #fad0c4' },
  ];

  if (!mounted) {
    return null; // یا ایک loading skeleton دکھائیں
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with 3D Animation */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 animate-gradient opacity-75"></div>
        
        {/* Animated background elements - Fixed values */}
        <div className="absolute inset-0">
          {backgroundElements.map((el, i) => (
            <div
              key={i}
              className="absolute rounded-full mix-blend-multiply filter blur-xl animate-float"
              style={{
                left: el.left,
                top: el.top,
                width: el.width,
                height: el.height,
                background: `linear-gradient(${el.gradient})`,
                animationDelay: el.delay,
                animationDuration: el.duration,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-float">
            <span className="gradient-text">Hafiz Sajid</span>
            <br />
            <span className="text-white text-4xl md:text-6xl">Premium Shop</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto animate-pulse-slow">
            Experience the finest quality products with exceptional service
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <GradientButton>Shop Now</GradientButton>
            <GradientButton className="bg-gradient-to-r from-green-400 to-blue-500">Explore Products</GradientButton>
          </div>
        </div>

        {/* 3D rotating elements - Fixed positions */}
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-gradient-to-r from-yellow-400 to-red-500 rounded-full animate-spin-slow blur-xl"></div>
        <div className="absolute top-20 right-20 w-40 h-40 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-bounce-slow blur-xl"></div>
      </section>

      {/* Products Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-16">
            <span className="gradient-text animate-rainbow">Our Premium Products</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 glass-morphism">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-16">
            <span className="gradient-text">Why Choose Us</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '✨', title: 'Premium Quality', desc: '100% authentic products' },
              { icon: '🚀', title: 'Fast Delivery', desc: 'Express shipping available' },
              { icon: '💎', title: 'Best Prices', desc: 'Competitive market rates' },
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-white/10 backdrop-blur-lg transform hover:scale-105 transition-all duration-500 animate-float"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-6xl mb-4 animate-bounce-slow">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-white/80">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Owner Info Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-3xl p-1 animate-gradient" style={{ backgroundSize: '200% 200%' }}>
            <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-48 h-48 rounded-full bg-gradient-to-r from-yellow-400 to-red-500 p-1 animate-spin-slow">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                    <span className="text-6xl">👤</span>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Store Owner</h3>
                  <p className="text-2xl text-white mb-2">{ownerInfo.name}</p>
                  <p className="text-xl text-white/80 mb-2">📞 {ownerInfo.phone}</p>
                  <p className="text-xl text-white/80 mb-2">✉️ {ownerInfo.email}</p>
                  <p className="text-xl text-white/80">📍 {ownerInfo.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}