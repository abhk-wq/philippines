'use client'

import { useState } from 'react'

export default function AIOverview() {
  const [activeFeature, setActiveFeature] = useState(0)

  const aiFeatures = [
    {
      title: 'Smart Trade Insights',
      description: 'AI-powered analytics that identify emerging market opportunities and predict trade trends before they happen.',
      icon: '🧠',
      stat: '95% Accuracy',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Automated Buyer Matching',
      description: 'Machine learning algorithms connect you with the most relevant buyers and suppliers based on your trade patterns.',
      icon: '🤝',
      stat: '10K+ Matches/Day',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Predictive Analytics',
      description: 'Forecast demand, pricing trends, and market shifts with our advanced AI prediction models.',
      icon: '📈',
      stat: '6 Months Forecast',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      title: 'Risk Assessment',
      description: 'Real-time risk analysis of potential partners, shipments, and market conditions powered by AI.',
      icon: '🛡️',
      stat: '99.8% Detection',
      gradient: 'from-green-500 to-emerald-500'
    }
  ]

  return (
    <section className="relative py-20 md:py-32 bg-gray-50 overflow-hidden">
      {/* Animated Blur Circle Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-400 rounded-full filter blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Line Pattern Overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-300 rounded-full px-6 py-2 mb-6">
            <span className="text-2xl">🤖</span>
            <span className="text-blue-700 font-semibold">Powered by Artificial Intelligence</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            AI-Powered Trade Intelligence
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Harness the power of artificial intelligence to transform raw trade data into actionable insights that drive your business forward.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {aiFeatures.map((feature, index) => (
            <div
              key={index}
              className={`group relative bg-white backdrop-blur-sm border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 cursor-pointer ${
                activeFeature === index ? 'ring-2 ring-blue-400 shadow-lg' : ''
              }`}
              onMouseEnter={() => setActiveFeature(index)}
            >
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="text-5xl mb-4">{feature.icon}</div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {feature.description}
                </p>
                
                {/* Stat Badge */}
                <div className={`inline-flex items-center gap-2 bg-gradient-to-r ${feature.gradient} bg-opacity-10 border border-gray-300 rounded-full px-4 py-2`}>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="text-gray-900 font-semibold text-sm">{feature.stat}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Card */}
        <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 rounded-3xl p-8 md:p-12 overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Experience AI-Driven Trade Intelligence
              </h3>
              <p className="text-blue-100 text-lg max-w-2xl">
                Join thousands of businesses already leveraging AI to make smarter trade decisions and uncover hidden opportunities in the global market.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <a href='https://dashboard.exportgenius.in/sign-up' target='_blank'>  <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                Start Free Trial
              </button></a>
            <a href='/schedule-demo' target='_blank'>  <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all duration-300">
                See Demo
              </button></a>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        
      </div>
    </section>
  )
}
