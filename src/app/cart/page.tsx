'use client';

import React, { useState } from 'react';
import { products } from '@/lib/constants';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { ...products[0], quantity: 2 },
    { ...products[1], quantity: 1 },
    { ...products[2], quantity: 3 }
  ]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 200;
  const tax = subtotal * 0.17; // 17% tax
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-12">
          <span className="gradient-text animate-rainbow">Shopping Cart</span>
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-8xl mb-6 inline-block animate-bounce-slow">🛒</span>
            <h2 className="text-3xl text-white mb-4">Your cart is empty</h2>
            <button 
              onClick={() => window.location.href = '/products'}
              className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-xl font-bold text-lg transform hover:scale-105 transition-all duration-300"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={item.id}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-1 animate-float"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-black/50 backdrop-blur-xl rounded-2xl p-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="w-32 h-32 rounded-xl overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                        <p className="text-pink-400 font-bold text-lg mb-3">Rs. {item.price}</p>
                        
                        <div className="flex items-center gap-4">
                          <div className="flex items-center bg-white/10 rounded-lg">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/20 rounded-l-lg"
                            >
                              -
                            </button>
                            <span className="w-12 text-center text-white font-bold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/20 rounded-r-lg"
                            >
                              +
                            </button>
                          </div>
                          
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-red-400 hover:text-red-300 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-2xl font-bold gradient-text">
                          Rs. {item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-1 animate-float h-fit">
              <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-6">
                <h2 className="text-2xl font-bold gradient-text mb-6">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-white/80">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal}</span>
                  </div>
                  <div className="flex justify-between text-white/80">
                    <span>Shipping</span>
                    <span>Rs. {shipping}</span>
                  </div>
                  <div className="flex justify-between text-white/80">
                    <span>Tax (17%)</span>
                    <span>Rs. {Math.round(tax)}</span>
                  </div>
                  <div className="border-t border-white/20 pt-3">
                    <div className="flex justify-between text-white font-bold text-xl">
                      <span>Total</span>
                      <span className="gradient-text">Rs. {Math.round(total)}</span>
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => alert('Checkout functionality coming soon!')}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-xl font-bold text-lg transform hover:scale-105 transition-all duration-300 mb-3"
                >
                  Proceed to Checkout
                </button>
                
                <button 
                  onClick={() => window.location.href = '/products'}
                  className="w-full bg-white/10 text-white py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}