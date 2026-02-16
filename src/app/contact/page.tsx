'use client';

import React, { useState } from 'react';
import { ownerInfo } from '@/lib/constants';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent successfully! We will contact you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-12">
          <span className="gradient-text animate-rainbow">Contact Us</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-1 animate-float">
              <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
                <h2 className="text-3xl font-bold gradient-text mb-6">Get in Touch</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-white/80 text-lg">
                    <span className="text-3xl bg-gradient-to-r from-yellow-400 to-red-500 p-3 rounded-full">📞</span>
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className="text-white">{ownerInfo.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-white/80 text-lg">
                    <span className="text-3xl bg-gradient-to-r from-green-400 to-blue-500 p-3 rounded-full">✉️</span>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-white">{ownerInfo.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-white/80 text-lg">
                    <span className="text-3xl bg-gradient-to-r from-purple-400 to-pink-500 p-3 rounded-full">📍</span>
                    <div>
                      <p className="font-semibold">Address</p>
                      <p className="text-white">{ownerInfo.address}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-1 animate-float" style={{ animationDelay: '0.2s' }}>
              <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
                <h2 className="text-3xl font-bold gradient-text mb-4">Business Hours</h2>
                <div className="space-y-2 text-white/80">
                  <p>Monday - Friday: 9:00 AM - 8:00 PM</p>
                  <p>Saturday: 10:00 AM - 6:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-r from-yellow-600 to-red-600 rounded-3xl p-1 animate-float" style={{ animationDelay: '0.4s' }}>
            <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
              <h2 className="text-3xl font-bold gradient-text mb-6">Send Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-pink-500 transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div>
                  <label className="block text-white mb-2">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-pink-500 transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
                
                <div>
                  <label className="block text-white mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-pink-500 transition-colors"
                    placeholder="Enter your message"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-xl font-bold text-lg transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/50"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}