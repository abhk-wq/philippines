'use client'

import { useEffect, useRef, useState } from 'react'

export default function GlobalTradeIntelligence() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-20 md:py-32 bg-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Dotted Pattern */}
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: 'radial-gradient(circle, #D1D5DB 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}></div>
        
        {/* Floating Blur Circles */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-gray-300 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-300 rounded-full filter blur-3xl opacity-30 animate-pulse" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gray-200 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '3s'}}></div>
        
        {/* Animated Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#9CA3AF', stopOpacity: 0.5}} />
              <stop offset="100%" style={{stopColor: '#D1D5DB', stopOpacity: 0}} />
            </linearGradient>
          </defs>
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="url(#lineGrad1)" strokeWidth="2" className={isVisible ? 'animate-pulse' : ''} />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="url(#lineGrad1)" strokeWidth="2" className={isVisible ? 'animate-pulse' : ''} style={{animationDelay: '0.5s'}} />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 px-6 py-3 rounded-full text-sm font-semibold mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
            </svg>
            Global Intelligence
          </div>
          
          <h2 className={`text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Empowering Global Trade
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              With Intelligence
            </span>
          </h2>
          
          <p className={`text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Transform your business with data-driven insights from the world&apos;s most comprehensive trade intelligence platform
          </p>
        </div>

        {/* Feature Cards Grid */}
        

        {/* Bottom Content - Two Column */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Benefits */}
          <div className={`transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Why Choose Our Platform?
            </h3>
            <div className="space-y-4">
              {[
                {
                  title: 'Comprehensive Data Coverage',
                  description: 'Access detailed shipment records, supplier information, and market trends from every corner of the globe.'
                },
                {
                  title: 'Advanced Analytics Tools',
                  description: 'Transform raw data into actionable insights with our powerful analytics and visualization tools.'
                },
                {
                  title: 'Real-Time Intelligence',
                  description: 'Stay ahead of the competition with instant alerts and updates on market movements.'
                },
                {
                  title: 'Expert Support',
                  description: 'Our team of trade intelligence experts is here to help you succeed 24/7.'
                }
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="group flex gap-4 bg-white border border-gray-200 rounded-xl p-5 hover:bg-blue-50 hover:border-blue-300 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">{benefit.title}</h4>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Interactive Visualization */}
          <div className={`relative transition-all duration-700 delay-900 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="relative bg-white border border-gray-200 rounded-3xl p-8 overflow-hidden shadow-lg">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-gray-200/40 to-gray-300/40 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Global Trade Network
                </h4>
                
                {/* SVG Visualization */}
                <svg viewBox="0 0 400 400" className="w-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="globeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#3B82F6', stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: '#6366F1', stopOpacity: 1}} />
                    </linearGradient>
                    <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" style={{stopColor: '#93C5FD', stopOpacity: 0.4}} />
                      <stop offset="100%" style={{stopColor: '#DBEAFE', stopOpacity: 0}} />
                    </radialGradient>
                  </defs>
                  
                  {/* Glow effect */}
                  <circle cx="200" cy="200" r="150" fill="url(#glowGrad)" className={isVisible ? 'animate-pulse' : ''} />
                  
                  {/* Globe */}
                  <circle cx="200" cy="200" r="100" fill="none" stroke="url(#globeGrad)" strokeWidth="3" />
                  <ellipse cx="200" cy="200" rx="100" ry="40" fill="none" stroke="url(#globeGrad)" strokeWidth="2" opacity="0.6" />
                  <ellipse cx="200" cy="200" rx="40" ry="100" fill="none" stroke="url(#globeGrad)" strokeWidth="2" opacity="0.6" />
                  <line x1="100" y1="200" x2="300" y2="200" stroke="url(#globeGrad)" strokeWidth="2" opacity="0.6" />
                  
                  {/* Connection points */}
                  {[
                    { x: 200, y: 100, delay: '0s' },
                    { x: 280, y: 150, delay: '0.3s' },
                    { x: 280, y: 250, delay: '0.6s' },
                    { x: 200, y: 300, delay: '0.9s' },
                    { x: 120, y: 250, delay: '1.2s' },
                    { x: 120, y: 150, delay: '1.5s' }
                  ].map((point, i) => (
                    <g key={i}>
                      <circle 
                        cx={point.x} 
                        cy={point.y} 
                        r="8" 
                        fill="#3B82F6" 
                        className={isVisible ? 'animate-ping' : ''} 
                        style={{animationDelay: point.delay, animationDuration: '2s'}}
                      />
                      <circle cx={point.x} cy={point.y} r="6" fill="#6366F1" />
                      <line 
                        x1="200" 
                        y1="200" 
                        x2={point.x} 
                        y2={point.y} 
                        stroke="#3B82F6" 
                        strokeWidth="1" 
                        strokeDasharray="4,4" 
                        opacity="0.5"
                        className={isVisible ? 'animate-pulse' : ''}
                        style={{animationDelay: point.delay}}
                      />
                    </g>
                  ))}
                  
                  {/* Center hub */}
                  <circle cx="200" cy="200" r="15" fill="#3B82F6" />
                  <circle cx="200" cy="200" r="10" fill="#6366F1" className={isVisible ? 'animate-pulse' : ''} />
                </svg>
                
                <p className="text-center text-gray-600 mt-6">
                  Connected to 190+ countries with real-time data synchronization
                </p>
              </div>
            </div>
            
            {/* Call to Action */}
            <div className="mt-8 text-center">
            <a href='https://dashboard.exportgenius.in/sign-up' target='_blank'>  <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/30 transition-all transform hover:scale-105">
                Start Your Free Trial
              </button></a>
              <p className="text-gray-600 text-sm mt-3">No credit card required • 14-day free trial</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
