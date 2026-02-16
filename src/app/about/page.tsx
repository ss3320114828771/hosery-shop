'use client';

import React from 'react';
import { ownerInfo } from '@/lib/constants';

export default function About() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-12">
          <span className="gradient-text animate-rainbow">About Us</span>
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6 animate-float">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-1">
              <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
                <h2 className="text-3xl font-bold gradient-text mb-4">Our Story</h2>
                <p className="text-white/80 text-lg leading-relaxed">
                  Welcome to {ownerInfo.name}'s Premium Shop. Based in the heart of Village Adlana, 
                  Tehsil Bhawana, District Chiniot, we have been serving our community with the 
                  finest products and exceptional service for years.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-1">
              <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
                <h2 className="text-3xl font-bold gradient-text mb-4">Our Mission</h2>
                <p className="text-white/80 text-lg leading-relaxed">
                  To provide our customers with the highest quality products at competitive prices, 
                  while maintaining the personal touch and trust that defines our family business.
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-6 animate-float" style={{ animationDelay: '0.2s' }}>
            <div className="bg-gradient-to-r from-yellow-600 to-red-600 rounded-3xl p-1">
              <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
                <h2 className="text-3xl font-bold gradient-text mb-4">Our Values</h2>
                <ul className="space-y-3 text-white/80 text-lg">
                  <li className="flex items-center gap-2">
                    <span className="text-2xl">✨</span> Quality First
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-2xl">🤝</span> Customer Trust
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-2xl">💎</span> Integrity
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-2xl">🌟</span> Excellence
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-3xl p-1">
              <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
                <h2 className="text-3xl font-bold gradient-text mb-4">Contact Details</h2>
                <div className="space-y-2 text-white/80 text-lg">
                  <p>📞 {ownerInfo.phone}</p>
                  <p>✉️ {ownerInfo.email}</p>
                  <p>📍 {ownerInfo.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}