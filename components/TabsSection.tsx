'use client'

import { useState } from 'react'

export default function TabsSection() {
  const [activeTab, setActiveTab] = useState('supplier')

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Dot Pattern Background */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: 'radial-gradient(circle, #3B82F6 1px, transparent 1px)',
        backgroundSize: '30px 30px'
      }}></div>
      
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Discover Your Opportunities
          </div>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent mb-4">
            Connect with Global Trade Partners
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Access verified suppliers, buyers, and market intelligence to grow your business worldwide
          </p>
        </div>

        {/* Tabs Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-xl border border-white/50">
            <button
              onClick={() => setActiveTab('supplier')}
              className={`px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'supplier'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
                <span>Find Supplier</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('buyer')}
              className={`px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'buyer'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                <span>Find Buyer</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('research')}
              className={`px-6 md:px-8 py-3 md:py-4 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === 'research'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
                <span>Market Research</span>
              </div>
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/50">
          {activeTab === 'supplier' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-8 md:p-12 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Supplier Discovery
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  Connect with Verified Suppliers
                </h3>
                <p className="text-blue-100 mb-8 text-lg">
                  Access a comprehensive database of global suppliers with verified credentials, product catalogs, and trade histories.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="bg-white/20 rounded-lg p-2 flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Verified Credentials</h4>
                      <p className="text-blue-100 text-sm">All suppliers undergo strict verification process</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="bg-white/20 rounded-lg p-2 flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Product Catalogs</h4>
                      <p className="text-blue-100 text-sm">Browse extensive product offerings and specifications</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="bg-white/20 rounded-lg p-2 flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Trade History</h4>
                      <p className="text-blue-100 text-sm">Review past shipments and business reliability</p>
                    </div>
                  </div>
                </div>
                <button className="w-full md:w-auto px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-xl transition-all transform hover:scale-105">
                  Start Finding Suppliers
                </button>
              </div>
              <div className="p-8 md:p-12 bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
                <svg viewBox="0 0 400 400" className="w-full max-w-md" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#3B82F6', stopOpacity: 0.3}} />
                      <stop offset="100%" style={{stopColor: '#6366F1', stopOpacity: 0.3}} />
                    </linearGradient>
                  </defs>
                  <circle cx="200" cy="200" r="150" fill="url(#grad1)" />
                  <circle cx="200" cy="200" r="120" fill="#DBEAFE" />
                  
                  {/* Factory/Building Icons */}
                  <rect x="130" y="150" width="50" height="60" rx="4" fill="#3B82F6" />
                  <rect x="140" y="130" width="10" height="20" fill="#2563EB" />
                  <rect x="160" y="130" width="10" height="20" fill="#2563EB" />
                  <rect x="135" y="165" width="10" height="15" fill="#60A5FA" opacity="0.5" />
                  <rect x="155" y="165" width="10" height="15" fill="#60A5FA" opacity="0.5" />
                  <rect x="135" y="185" width="10" height="15" fill="#60A5FA" opacity="0.5" />
                  <rect x="155" y="185" width="10" height="15" fill="#60A5FA" opacity="0.5" />
                  
                  <rect x="220" y="150" width="50" height="60" rx="4" fill="#3B82F6" />
                  <rect x="230" y="130" width="10" height="20" fill="#2563EB" />
                  <rect x="250" y="130" width="10" height="20" fill="#2563EB" />
                  <rect x="225" y="165" width="10" height="15" fill="#60A5FA" opacity="0.5" />
                  <rect x="245" y="165" width="10" height="15" fill="#60A5FA" opacity="0.5" />
                  <rect x="225" y="185" width="10" height="15" fill="#60A5FA" opacity="0.5" />
                  <rect x="245" y="185" width="10" height="15" fill="#60A5FA" opacity="0.5" />
                  
                  {/* Connection lines */}
                  <line x1="155" y1="180" x2="200" y2="200" stroke="#3B82F6" strokeWidth="3" strokeDasharray="5,5" />
                  <line x1="245" y1="180" x2="200" y2="200" stroke="#3B82F6" strokeWidth="3" strokeDasharray="5,5" />
                  
                  {/* Center hub */}
                  <circle cx="200" cy="200" r="30" fill="#1E40AF" />
                  <circle cx="200" cy="200" r="20" fill="#3B82F6" />
                  <path d="M 200 190 L 205 200 L 200 210 L 195 200 Z" fill="white" />
                </svg>
              </div>
            </div>
          )}

          {activeTab === 'buyer' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-8 md:p-12 bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Buyer Intelligence
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  Discover Active Buyers
                </h3>
                <p className="text-purple-100 mb-8 text-lg">
                  Identify and connect with active importers and buyers looking for your products in global markets.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="bg-white/20 rounded-lg p-2 flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Import Volume Analysis</h4>
                      <p className="text-purple-100 text-sm">See buying patterns and shipment frequencies</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="bg-white/20 rounded-lg p-2 flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Geographic Insights</h4>
                      <p className="text-purple-100 text-sm">Identify buyers by country and region</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="bg-white/20 rounded-lg p-2 flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Contact Information</h4>
                      <p className="text-purple-100 text-sm">Direct access to buyer contact details</p>
                    </div>
                  </div>
                </div>
                <button className="w-full md:w-auto px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl hover:shadow-xl transition-all transform hover:scale-105">
                  Discover Buyers
                </button>
              </div>
              <div className="p-8 md:p-12 bg-gradient-to-br from-gray-50 to-purple-50 flex items-center justify-center">
                <svg viewBox="0 0 400 400" className="w-full max-w-md" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#6366F1', stopOpacity: 0.3}} />
                      <stop offset="100%" style={{stopColor: '#A855F7', stopOpacity: 0.3}} />
                    </linearGradient>
                  </defs>
                  <circle cx="200" cy="200" r="150" fill="url(#grad2)" />
                  <circle cx="200" cy="200" r="120" fill="#EDE9FE" />
                  
                  {/* Globe */}
                  <circle cx="200" cy="200" r="80" fill="#6366F1" opacity="0.2" />
                  <ellipse cx="200" cy="200" rx="80" ry="30" fill="none" stroke="#6366F1" strokeWidth="2" />
                  <ellipse cx="200" cy="200" rx="40" ry="80" fill="none" stroke="#6366F1" strokeWidth="2" />
                  <line x1="120" y1="200" x2="280" y2="200" stroke="#6366F1" strokeWidth="2" />
                  
                  {/* People icons around globe */}
                  <circle cx="200" cy="100" r="12" fill="#8B5CF6" />
                  <path d="M 200 112 Q 185 125 185 140 L 215 140 Q 215 125 200 112" fill="#8B5CF6" />
                  
                  <circle cx="280" cy="200" r="12" fill="#8B5CF6" />
                  <path d="M 280 212 Q 265 225 265 240 L 295 240 Q 295 225 280 212" fill="#8B5CF6" />
                  
                  <circle cx="120" cy="200" r="12" fill="#8B5CF6" />
                  <path d="M 120 212 Q 105 225 105 240 L 135 240 Q 135 225 120 212" fill="#8B5CF6" />
                  
                  <circle cx="200" cy="300" r="12" fill="#8B5CF6" />
                  <path d="M 200 312 Q 185 325 185 340 L 215 340 Q 215 325 200 312" fill="#8B5CF6" />
                </svg>
              </div>
            </div>
          )}

          {activeTab === 'research' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-8 md:p-12 bg-gradient-to-br from-blue-700 to-indigo-800 text-white">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Market Intelligence
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  In-Depth Market Research
                </h3>
                <p className="text-blue-100 mb-8 text-lg">
                  Gain competitive advantage with comprehensive market analysis, trends, and strategic insights.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="bg-white/20 rounded-lg p-2 flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Trend Analysis</h4>
                      <p className="text-blue-100 text-sm">Track market trends and forecast opportunities</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="bg-white/20 rounded-lg p-2 flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Competitive Analysis</h4>
                      <p className="text-blue-100 text-sm">Monitor competitors and market positioning</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="bg-white/20 rounded-lg p-2 flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Custom Reports</h4>
                      <p className="text-blue-100 text-sm">Generate detailed market research reports</p>
                    </div>
                  </div>
                </div>
                <button className="w-full md:w-auto px-8 py-4 bg-white text-blue-700 font-semibold rounded-xl hover:shadow-xl transition-all transform hover:scale-105">
                  Start Research
                </button>
              </div>
              <div className="p-8 md:p-12 bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
                <svg viewBox="0 0 400 400" className="w-full max-w-md" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#3B82F6', stopOpacity: 0.3}} />
                      <stop offset="100%" style={{stopColor: '#6366F1', stopOpacity: 0.3}} />
                    </linearGradient>
                  </defs>
                  <circle cx="200" cy="200" r="150" fill="url(#grad3)" />
                  <circle cx="200" cy="200" r="120" fill="#DBEAFE" />
                  
                  {/* Bar chart */}
                  <rect x="100" y="220" width="40" height="80" rx="4" fill="#3B82F6" />
                  <rect x="155" y="180" width="40" height="120" rx="4" fill="#3B82F6" />
                  <rect x="210" y="150" width="40" height="150" rx="4" fill="#3B82F6" />
                  <rect x="265" y="130" width="40" height="170" rx="4" fill="#3B82F6" />
                  
                  {/* Trend line */}
                  <polyline points="120,240 175,200 230,170 285,150" stroke="#2563EB" strokeWidth="4" fill="none" strokeLinecap="round" />
                  <circle cx="120" cy="240" r="6" fill="#2563EB" />
                  <circle cx="175" cy="200" r="6" fill="#2563EB" />
                  <circle cx="230" cy="170" r="6" fill="#2563EB" />
                  <circle cx="285" cy="150" r="6" fill="#2563EB" />
                  
                  {/* Magnifying glass */}
                  <circle cx="280" cy="120" r="25" fill="none" stroke="#1E40AF" strokeWidth="4" />
                  <line x1="298" y1="138" x2="315" y2="155" stroke="#1E40AF" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
