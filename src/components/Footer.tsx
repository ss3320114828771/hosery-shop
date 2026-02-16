'use client';

import React from 'react';
import { ownerInfo } from '@/lib/constants';

const Footer = () => {
  return (
    <footer className="glass-morphism mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="animate-float">
            <h3 className="text-2xl font-bold gradient-text mb-4">About Us</h3>
            <p className="text-white/80">
              {ownerInfo.name}'s premium shop offering the best products with exceptional quality and service.
            </p>
          </div>
          
          <div className="animate-float" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-bold gradient-text mb-4">Contact Info</h3>
            <p className="text-white/80 mb-2">📞 {ownerInfo.phone}</p>
            <p className="text-white/80 mb-2">✉️ {ownerInfo.email}</p>
            <p className="text-white/80">📍 {ownerInfo.address}</p>
          </div>
          
          <div className="animate-float" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-2xl font-bold gradient-text mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-pink-500 transition-colors duration-300 transform hover:scale-125">
                <span className="text-2xl">📱</span>
              </a>
              <a href="#" className="text-white hover:text-blue-500 transition-colors duration-300 transform hover:scale-125">
                <span className="text-2xl">💬</span>
              </a>
              <a href="#" className="text-white hover:text-purple-500 transition-colors duration-300 transform hover:scale-125">
                <span className="text-2xl">📷</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 border-t border-white/20 pt-8 text-center">
          <p className="text-white/60 animate-pulse-slow">
            © 2024 {ownerInfo.name}. All rights reserved. Made with ❤️ in Village Adlana
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;