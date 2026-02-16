'use client';

import React, { useState } from 'react';

export default function AdminLogin() {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple admin login (in production, use proper authentication)
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      window.location.href = '/admin/dashboard';
    } else {
      alert('Invalid credentials! Use admin/admin123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-3xl p-1 animate-float">
          <div className="bg-black/70 backdrop-blur-xl rounded-3xl p-8">
            <div className="text-center mb-8">
              <span className="text-6xl inline-block animate-bounce-slow">🔐</span>
              <h1 className="text-4xl font-bold gradient-text mt-4">Admin Login</h1>
              <p className="text-white/60 mt-2">Access your dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white mb-2">Username</label>
                <input
                  type="text"
                  value={credentials.username}
                  onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-pink-500 transition-colors"
                  placeholder="Enter username"
                  required
                />
              </div>

              <div>
                <label className="block text-white mb-2">Password</label>
                <input
                  type="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-pink-500 transition-colors"
                  placeholder="Enter password"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-xl font-bold text-lg transform hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/50"
              >
                Login
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-white/50 text-sm">
                Demo credentials: admin / admin123
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}