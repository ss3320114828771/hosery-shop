'use client';

import React from 'react';
import { ownerInfo } from '@/lib/constants';

export default function Directions() {
  const directions = [
    {
      from: 'From Faisalabad',
      gradient: 'from-blue-600 to-cyan-600',
      steps: [
        'Take M-3 motorway towards Chiniot',
        'Exit at Bhawana interchange',
        'Head towards Bhawana city',
        'From Bhawana, take road to Adlana village',
        'Shop is located in main bazaar, Adlana'
      ]
    },
    {
      from: 'From Sargodha',
      gradient: 'from-green-600 to-emerald-600',
      steps: [
        'Take Sargodha-Bhawana road',
        'Drive towards Bhawana (approx 45 minutes)',
        'Pass through Bhawana city',
        'Continue to Adlana village (10 minutes)',
        'Shop is on right side in main bazaar'
      ]
    },
    {
      from: 'From Chiniot',
      gradient: 'from-yellow-600 to-orange-600',
      steps: [
        'Take Chiniot-Bhawana road',
        'Drive towards Bhawana (approx 30 minutes)',
        'Before reaching Bhawana, turn to Adlana',
        'Follow road to village center',
        'Shop is in main commercial area'
      ]
    },
    {
      from: 'From Lahore',
      gradient: 'from-purple-600 to-pink-600',
      steps: [
        'Take M-2 motorway to Faisalabad',
        'Switch to M-3 towards Chiniot',
        'Exit at Bhawana interchange',
        'Follow signs to Bhawana then Adlana',
        'Total journey approx 3 hours'
      ]
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-12">
          <span className="gradient-text animate-rainbow">Directions</span>
        </h1>

        {/* Location Card */}
        <div className="bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 rounded-3xl p-1 mb-12 animate-float">
          <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
            <div className="text-center">
              <span className="text-6xl mb-4 inline-block animate-bounce-slow">📍</span>
              <h2 className="text-3xl font-bold gradient-text mb-4">Our Location</h2>
              <p className="text-2xl text-white/90 mb-2">{ownerInfo.address}</p>
              <p className="text-xl text-white/70">Village Adlana, Tehsil Bhawana, District Chiniot</p>
              
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-full font-semibold transform hover:scale-110 transition-all duration-300">
                  Get Directions
                </button>
                <button className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full font-semibold transform hover:scale-110 transition-all duration-300">
                  Share Location
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-gradient-to-r from-gray-700 to-gray-900 rounded-3xl p-1 mb-12">
          <div className="bg-black/70 backdrop-blur-xl rounded-3xl p-8 h-96 flex items-center justify-center">
            <div className="text-center">
              <span className="text-8xl mb-4 inline-block animate-pulse-slow">🗺️</span>
              <p className="text-2xl text-white/80">Interactive Map Loading...</p>
              <p className="text-white/60 mt-2">View our location in Village Adlana, Bhawana</p>
            </div>
          </div>
        </div>

        {/* Directions Grid */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
          <span className="gradient-text">How to Reach Us</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {directions.map((direction, index) => (
            <div
              key={direction.from}
              className={`bg-gradient-to-r ${direction.gradient} rounded-3xl p-1 animate-float`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8 h-full">
                <h3 className="text-2xl font-bold gradient-text mb-4">Coming {direction.from}</h3>
                <ol className="space-y-3">
                  {direction.steps.map((step, i) => (
                    <li key={i} className="text-white/80 text-lg flex gap-3">
                      <span className="w-6 h-6 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0 mt-1">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>

        {/* Transport Options */}
        <div className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-1">
          <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
            <h2 className="text-3xl font-bold gradient-text mb-6 text-center">Transport Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: '🚗', title: 'By Car', desc: 'Parking available at shop' },
                { icon: '🚌', title: 'By Bus', desc: 'Buses available from all major cities' },
                { icon: '🚂', title: 'By Train', desc: 'Nearest railway station: Bhawana' }
              ].map((option, index) => (
                <div key={index} className="text-center p-6 bg-white/10 rounded-xl">
                  <span className="text-4xl mb-3 inline-block animate-bounce-slow">{option.icon}</span>
                  <h3 className="text-xl font-bold text-white mb-2">{option.title}</h3>
                  <p className="text-white/70">{option.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Landmarks Section */}
        <div className="mt-12 bg-gradient-to-r from-pink-600 to-red-600 rounded-3xl p-1">
          <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
            <h2 className="text-3xl font-bold gradient-text mb-6 text-center">Nearby Landmarks</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: 'Bhawana Railway Station', distance: '10 km', icon: '🚉' },
                { name: 'Government Hospital', distance: '2 km', icon: '🏥' },
                { name: 'Adlana Post Office', distance: '0.5 km', icon: '🏣' },
                { name: 'Bhawana Bus Stand', distance: '8 km', icon: '🚏' }
              ].map((landmark, index) => (
                <div key={index} className="bg-white/10 p-4 rounded-xl text-center">
                  <span className="text-3xl mb-2 block">{landmark.icon}</span>
                  <h3 className="text-lg font-bold text-white">{landmark.name}</h3>
                  <p className="text-white/70">{landmark.distance}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact for Directions */}
        <div className="mt-12 text-center">
          <p className="text-xl text-white/80 mb-4">
            Need help finding us? Contact us anytime!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${ownerInfo.phone}`} className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-3 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 inline-flex items-center gap-2">
              <span>📞</span> Call Now
            </a>
            <a href={`https://wa.me/${ownerInfo.phone.replace(/\s/g, '')}`} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-8 py-3 rounded-full font-semibold transform hover:scale-105 transition-all duration-300 inline-flex items-center gap-2">
              <span>💬</span> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}