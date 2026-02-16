'use client';

import React, { useState } from 'react';
import { products } from '@/lib/constants';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Total Orders', value: '156', icon: '📦', gradient: 'from-blue-600 to-cyan-600' },
    { label: 'Total Products', value: '48', icon: '🛍️', gradient: 'from-green-600 to-emerald-600' },
    { label: 'Total Customers', value: '1,234', icon: '👥', gradient: 'from-yellow-600 to-orange-600' },
    { label: 'Revenue', value: 'Rs. 456,789', icon: '💰', gradient: 'from-purple-600 to-pink-600' }
  ];

  const recentOrders = [
    { id: '#1001', customer: 'Ali Khan', amount: 'Rs. 5,999', status: 'Delivered' },
    { id: '#1002', customer: 'Sara Ahmed', amount: 'Rs. 3,499', status: 'Processing' },
    { id: '#1003', customer: 'Bilal Hussain', amount: 'Rs. 8,999', status: 'Shipped' },
    { id: '#1004', customer: 'Fatima Ali', amount: 'Rs. 2,499', status: 'Pending' }
  ];

  const allProducts = products.map(product => ({
    id: product.id,
    name: product.name,
    price: product.price,
    category: product.category,
    stock: Math.floor(Math.random() * 50) + 10,
    image: product.image
  }));

  const allCustomers = [
    { id: 1, name: 'Ali Khan', email: 'ali@example.com', orders: 5, total: 'Rs. 25,999' },
    { id: 2, name: 'Sara Ahmed', email: 'sara@example.com', orders: 3, total: 'Rs. 12,499' },
    { id: 3, name: 'Bilal Hussain', email: 'bilal@example.com', orders: 7, total: 'Rs. 35,899' },
    { id: 4, name: 'Fatima Ali', email: 'fatima@example.com', orders: 2, total: 'Rs. 8,999' }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Delivered': return 'bg-green-500/20 text-green-400';
      case 'Processing': return 'bg-yellow-500/20 text-yellow-400';
      case 'Shipped': return 'bg-blue-500/20 text-blue-400';
      case 'Pending': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-12">
          <span className="gradient-text animate-rainbow">Admin Dashboard</span>
        </h1>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {['overview', 'products', 'orders', 'customers', 'settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-full font-semibold capitalize transform hover:scale-105 transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`bg-gradient-to-r ${stat.gradient} rounded-2xl p-1 animate-float`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-black/50 backdrop-blur-xl rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/60 text-sm">{stat.label}</p>
                        <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                      </div>
                      <span className="text-4xl animate-bounce-slow">{stat.icon}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Orders */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-1">
              <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-6">
                <h2 className="text-2xl font-bold gradient-text mb-4">Recent Orders</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/20">
                        <th className="text-left py-3 text-white/80">Order ID</th>
                        <th className="text-left py-3 text-white/80">Customer</th>
                        <th className="text-left py-3 text-white/80">Amount</th>
                        <th className="text-left py-3 text-white/80">Status</th>
                        <th className="text-left py-3 text-white/80">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="border-b border-white/10">
                          <td className="py-3 text-white">{order.id}</td>
                          <td className="py-3 text-white">{order.customer}</td>
                          <td className="py-3 text-white">{order.amount}</td>
                          <td className="py-3">
                            <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3">
                            <button className="text-pink-400 hover:text-pink-300">View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: '➕', label: 'Add Product', gradient: 'from-green-600 to-emerald-600' },
                { icon: '📊', label: 'Generate Report', gradient: 'from-blue-600 to-cyan-600' },
                { icon: '⚙️', label: 'Settings', gradient: 'from-purple-600 to-pink-600' }
              ].map((action, index) => (
                <button
                  key={action.label}
                  className={`bg-gradient-to-r ${action.gradient} rounded-2xl p-6 transform hover:scale-105 transition-all duration-300 animate-float`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="text-3xl block mb-2">{action.icon}</span>
                  <span className="text-white font-semibold">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-1">
            <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold gradient-text">Product Management</h2>
                <button className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-2 rounded-full font-semibold transform hover:scale-105 transition-all duration-300">
                  + Add New Product
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="text-left py-3 text-white/80">Image</th>
                      <th className="text-left py-3 text-white/80">Name</th>
                      <th className="text-left py-3 text-white/80">Price</th>
                      <th className="text-left py-3 text-white/80">Category</th>
                      <th className="text-left py-3 text-white/80">Stock</th>
                      <th className="text-left py-3 text-white/80">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allProducts.map((product) => (
                      <tr key={product.id} className="border-b border-white/10">
                        <td className="py-3">
                          <div className="w-12 h-12 rounded-lg overflow-hidden">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                          </div>
                        </td>
                        <td className="py-3 text-white">{product.name}</td>
                        <td className="py-3 text-white">Rs. {product.price}</td>
                        <td className="py-3 text-white">{product.category}</td>
                        <td className="py-3 text-white">{product.stock}</td>
                        <td className="py-3">
                          <div className="flex gap-2">
                            <button className="text-blue-400 hover:text-blue-300">Edit</button>
                            <button className="text-red-400 hover:text-red-300">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-1">
            <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-6">
              <h2 className="text-2xl font-bold gradient-text mb-6">All Orders</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="text-left py-3 text-white/80">Order ID</th>
                      <th className="text-left py-3 text-white/80">Customer</th>
                      <th className="text-left py-3 text-white/80">Date</th>
                      <th className="text-left py-3 text-white/80">Amount</th>
                      <th className="text-left py-3 text-white/80">Status</th>
                      <th className="text-left py-3 text-white/80">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...recentOrders, 
                      { id: '#1005', customer: 'Ahmed Raza', amount: 'Rs. 4,599', status: 'Delivered' },
                      { id: '#1006', customer: 'Zainab Bibi', amount: 'Rs. 7,299', status: 'Processing' }
                    ].map((order) => (
                      <tr key={order.id} className="border-b border-white/10">
                        <td className="py-3 text-white">{order.id}</td>
                        <td className="py-3 text-white">{order.customer}</td>
                        <td className="py-3 text-white">2024-02-{Math.floor(Math.random() * 28) + 1}</td>
                        <td className="py-3 text-white">{order.amount}</td>
                        <td className="py-3">
                          <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-3">
                          <button className="text-pink-400 hover:text-pink-300">Manage</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-1">
            <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-6">
              <h2 className="text-2xl font-bold gradient-text mb-6">Customer Management</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="text-left py-3 text-white/80">ID</th>
                      <th className="text-left py-3 text-white/80">Name</th>
                      <th className="text-left py-3 text-white/80">Email</th>
                      <th className="text-left py-3 text-white/80">Orders</th>
                      <th className="text-left py-3 text-white/80">Total Spent</th>
                      <th className="text-left py-3 text-white/80">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allCustomers.map((customer) => (
                      <tr key={customer.id} className="border-b border-white/10">
                        <td className="py-3 text-white">#{customer.id}</td>
                        <td className="py-3 text-white">{customer.name}</td>
                        <td className="py-3 text-white">{customer.email}</td>
                        <td className="py-3 text-white">{customer.orders}</td>
                        <td className="py-3 text-white">{customer.total}</td>
                        <td className="py-3">
                          <button className="text-pink-400 hover:text-pink-300">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-3xl p-1">
            <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8">
              <h2 className="text-2xl font-bold gradient-text mb-6">Dashboard Settings</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">General Settings</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                      <span className="text-white">Store Name</span>
                      <input type="text" value="Hafiz Sajid Store" className="bg-white/20 text-white px-3 py-1 rounded-lg" />
                    </label>
                    <label className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                      <span className="text-white">Currency</span>
                      <select className="bg-white/20 text-white px-3 py-1 rounded-lg">
                        <option>PKR (Rs.)</option>
                        <option>USD ($)</option>
                      </select>
                    </label>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">Notification Settings</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-4 bg-white/10 rounded-xl">
                      <input type="checkbox" className="w-5 h-5" />
                      <span className="text-white">Email Notifications</span>
                    </label>
                    <label className="flex items-center gap-3 p-4 bg-white/10 rounded-xl">
                      <input type="checkbox" className="w-5 h-5" />
                      <span className="text-white">SMS Alerts</span>
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex gap-4">
                <button className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-3 rounded-xl font-semibold transform hover:scale-105 transition-all duration-300">
                  Save Changes
                </button>
                <button className="bg-white/10 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors">
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}