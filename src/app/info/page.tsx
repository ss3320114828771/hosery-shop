'use client';

import React from 'react';
import { ownerInfo } from '@/lib/constants';

export default function Info() {
  const infoSections = [
    {
      title: 'Shipping Information',
      icon: '🚚',
      gradient: 'from-blue-600 to-cyan-600',
      content: [
        'Free shipping on orders above Rs. 5000',
        'Standard delivery: 3-5 business days',
        'Express delivery: 24-48 hours',
        'Cash on delivery available',
        'International shipping available'
      ]
    },
    {
      title: 'Payment Methods',
      icon: '💳',
      gradient: 'from-green-600 to-emerald-600',
      content: [
        'Cash on Delivery',
        'Bank Transfer',
        'JazzCash/EasyPaisa',
        'Credit/Debit Cards',
        'Online Banking'
      ]
    },
    {
      title: 'Return Policy',
      icon: '🔄',
      gradient: 'from-yellow-600 to-orange-600',
      content: [
        '7-day return policy',
        'Full refund or exchange',
        'Product must be unused',
        'Original packaging required',
        'Free returns'
      ]
    },
    {
      title: 'Customer Support',
      icon: '🤝',
      gradient: 'from-purple-600 to-pink-600',
      content: [
        `Phone: ${ownerInfo.phone}`,
        `Email: ${ownerInfo.email}`,
        'Live chat available 9AM-6PM',
        'WhatsApp support',
        '24/7 email support'
      ]
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-12">
          <span className="gradient-text animate-rainbow">Information</span>
        </h1>

        {/* Owner Info Card */}
        <div className="bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 rounded-3xl p-1 mb-12 animate-float">
          <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 rounded-full bg-gradient-to-r from-yellow-400 to-red-500 p-1 animate-spin-slow">
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                  <span className="text-4xl">👤</span>
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold gradient-text mb-2">{ownerInfo.name}</h2>
                <p className="text-xl text-white/80 mb-1">📞 {ownerInfo.phone}</p>
                <p className="text-xl text-white/80 mb-1">✉️ {ownerInfo.email}</p>
                <p className="text-xl text-white/80">📍 {ownerInfo.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {infoSections.map((section, index) => (
            <div
              key={section.title}
              className={`bg-gradient-to-r ${section.gradient} rounded-3xl p-1 animate-float`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8 h-full">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl animate-bounce-slow">{section.icon}</span>
                  <h2 className="text-3xl font-bold gradient-text">{section.title}</h2>
                </div>
                <ul className="space-y-3">
                  {section.content.map((item, i) => (
                    <li key={i} className="text-white/80 text-lg flex items-center gap-2">
                      <span className="text-pink-500 text-xl">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-1">
          <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
            <h2 className="text-3xl font-bold gradient-text mb-6 text-center">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  q: 'How can I track my order?',
                  a: 'You will receive tracking information via SMS and email once your order is shipped.'
                },
                {
                  q: 'Do you offer wholesale prices?',
                  a: 'Yes, contact us directly for bulk orders and special pricing.'
                },
                {
                  q: 'Is my payment information secure?',
                  a: 'Absolutely! We use industry-standard encryption for all transactions.'
                },
                {
                  q: 'Can I change my order after placing it?',
                  a: 'Contact us immediately and we will try to accommodate changes if order is not processed.'
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white/10 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-white mb-2">{faq.q}</h3>
                  <p className="text-white/70">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}