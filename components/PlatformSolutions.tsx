'use client'

import { useState } from 'react'

export default function PlatformSolutions() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 relative overflow-hidden">
      {/* Dot Pattern Background */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle, #3B82F6 1px, transparent 1px)',
        backgroundSize: '30px 30px'
      }}></div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(#3B82F6 1px, transparent 1px), linear-gradient(90deg, #3B82F6 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full text-sm font-semibold mb-6 shadow-lg hover:shadow-xl transition-shadow">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
            Our Solutions
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Platform Solutions
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive tools designed to empower your business with actionable trade intelligence
          </p>
        </div>

        {/* Creative Solutions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Featured Large Card - Data Analytics */}
          <div 
            className="lg:col-span-8 group relative bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-10 md:p-12 overflow-hidden shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 transform hover:scale-[1.02]"
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Animated background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-800/30 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="text-white">
                <div className="bg-white/20 backdrop-blur-sm w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  Data Analytics Dashboard
                </h3>
                <p className="text-blue-100 mb-6 text-lg">
                  Visualize trade patterns with interactive charts, graphs, and customizable reports for deeper insights.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-3xl font-bold mb-1">99.9%</div>
                    <div className="text-blue-200 text-sm">Accuracy Rate</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-3xl font-bold mb-1">24/7</div>
                    <div className="text-blue-200 text-sm">Real-time Data</div>
                  </div>
                </div>
                <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-2xl transition-all transform hover:scale-105">
                  Explore Dashboard
                </button>
              </div>
              
              {/* Animated illustration */}
              <div className="hidden md:block">
                <svg viewBox="0 0 300 300" className="w-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="chartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#60A5FA', stopOpacity: 0.8}} />
                      <stop offset="100%" style={{stopColor: '#A78BFA', stopOpacity: 0.8}} />
                    </linearGradient>
                  </defs>
                  <rect x="40" y="180" width="40" height="80" rx="6" fill="url(#chartGrad)" className={hoveredCard === 1 ? 'animate-pulse' : ''} />
                  <rect x="95" y="140" width="40" height="120" rx="6" fill="url(#chartGrad)" className={hoveredCard === 1 ? 'animate-pulse' : ''} style={{animationDelay: '0.1s'}} />
                  <rect x="150" y="100" width="40" height="160" rx="6" fill="url(#chartGrad)" className={hoveredCard === 1 ? 'animate-pulse' : ''} style={{animationDelay: '0.2s'}} />
                  <rect x="205" y="60" width="40" height="200" rx="6" fill="url(#chartGrad)" className={hoveredCard === 1 ? 'animate-pulse' : ''} style={{animationDelay: '0.3s'}} />
                  
                  <polyline points="60,200 115,160 170,120 225,80" stroke="#FFF" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="5,5" className={hoveredCard === 1 ? 'animate-pulse' : ''} />
                  <circle cx="60" cy="200" r="6" fill="#FFF" className={hoveredCard === 1 ? 'animate-ping' : ''} />
                  <circle cx="115" cy="160" r="6" fill="#FFF" className={hoveredCard === 1 ? 'animate-ping' : ''} style={{animationDelay: '0.2s'}} />
                  <circle cx="170" cy="120" r="6" fill="#FFF" className={hoveredCard === 1 ? 'animate-ping' : ''} style={{animationDelay: '0.4s'}} />
                  <circle cx="225" cy="80" r="6" fill="#FFF" className={hoveredCard === 1 ? 'animate-ping' : ''} style={{animationDelay: '0.6s'}} />
                </svg>
              </div>
            </div>
          </div>

          {/* Alert System Card */}
          <div 
            className="lg:col-span-4 group bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-blue-200 overflow-hidden relative"
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full blur-3xl opacity-20 group-hover:scale-150 transition-transform duration-500"></div>
            
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Smart Alerts
              </h3>
              <p className="text-gray-600 mb-4">
                Stay ahead with real-time notifications on market changes and opportunities.
              </p>
              <div className="space-y-2 mb-6">
                {['Email & SMS', 'Custom Triggers', 'Real-time Updates'].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
                    {feature}
                  </div>
                ))}
              </div>
              <div className="inline-flex items-center text-blue-600 font-semibold hover:gap-3 transition-all cursor-pointer group">
                Learn More 
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row - 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Supplier Network */}
          <div className="group bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-indigo-200 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500"></div>
            
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Supplier Network
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                Connect with verified suppliers worldwide.
              </p>
              <div className="flex items-center gap-4 text-sm font-semibold">
                <div className="text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">5K+</div>
                  <div className="text-gray-500 text-xs">Suppliers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">190+</div>
                  <div className="text-gray-500 text-xs">Countries</div>
                </div>
              </div>
            </div>
          </div>

          {/* Market Intelligence */}
          <div className="group bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-white relative overflow-hidden">
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
            
            <div className="relative z-10">
              <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">
                Market Intelligence
              </h3>
              <p className="text-blue-100 mb-4 text-sm">
                Deep insights into market trends and forecasts.
              </p>
              <button className="px-6 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:shadow-xl transition-all text-sm">
                Get Insights
              </button>
            </div>
          </div>

          {/* API Integration */}
          <div className="group bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-blue-200 relative overflow-hidden">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500"></div>
            
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                API Integration
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                Seamlessly integrate with your systems.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-gray-700">99.9% Uptime</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row - 2 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Compliance Card */}
          <div className="group bg-gradient-to-br from-blue-700 to-indigo-800 rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-300 text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-10 right-10 w-32 h-32 border-4 border-white rounded-full"></div>
              <div className="absolute bottom-10 left-10 w-24 h-24 border-4 border-white rounded-full"></div>
            </div>
            
            <div className="relative z-10 flex items-center gap-6">
              <div className="bg-white/20 backdrop-blur-sm w-20 h-20 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform flex-shrink-0">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">
                  Compliance & Risk Management
                </h3>
                <p className="text-blue-100 mb-4">
                  Ensure regulatory compliance with automated screening and validation tools.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Sanctions Check', 'HS Code Validation', 'Risk Assessment'].map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Custom Solutions Card */}
          <div className="group bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-dashed border-blue-300 hover:border-blue-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-50"></div>
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                  </svg>
                </div>
                <span className="px-3 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold rounded-full">
                  Coming Soon
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Need Something Custom?
              </h3>
              <p className="text-gray-600 mb-6">
                We can build tailored solutions specific to your business needs. Let&apos;s discuss your requirements.
              </p>
             <a href='/schedule-demo' target='_blank'> <button className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all transform hover:scale-105">
                Contact Solutions Team
              </button></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
