'use client'

import { useState, useEffect } from 'react'

export default function Hero() {
  const [animateCards, setAnimateCards] = useState(false)

  useEffect(() => {
    setAnimateCards(true)
  }, [])

  return (
    <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 py-20 md:py-20 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Mexico Import Export Data
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Access verified Mexico customs data, identify suppliers & buyers, analyze trade trends, and grow your export-import business with our comprehensive trade intelligence platform.
            </p>
            <div className="flex gap-4 flex-wrap">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                Watch Demo
              </button>
            </div>
            <p className="text-blue-200 mt-6 text-sm">
              ✓ No credit card required • ✓ 7-day free trial • ✓ Full access to all features
            </p>
          </div>
          <div className="hidden md:block">
            <div className="bg-blue-800 bg-opacity-50 rounded-lg p-8 border border-blue-600 overflow-hidden">
              {/* Animated Dashboard Preview */}
              <div className="space-y-4">
                {/* Header */}
                <div className="bg-blue-700 bg-opacity-50 p-3 rounded-lg border border-blue-500">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-blue-400 rounded animate-pulse"></div>
                    <div className="h-2 bg-blue-400 rounded w-24 animate-pulse"></div>
                  </div>
                  <div className="h-1 bg-blue-500 rounded w-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                </div>

                {/* Top Metrics Row */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Shipments', value: '70M+' },
                    { label: 'Countries', value: '190+' }
                  ].map((item, i) => (
                    <div 
                      key={i}
                      className={`bg-gradient-to-br from-blue-600 to-blue-700 p-3 rounded border border-blue-500 transform transition-all duration-1000 ${
                        animateCards ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                      }`}
                      style={{ transitionDelay: `${i * 0.1}s` }}
                    >
                      <div className="text-xs text-blue-300">{item.label}</div>
                      <div className="text-lg font-bold text-blue-100">{item.value}</div>
                    </div>
                  ))}
                </div>

                {/* Bar Chart */}
                <div className={`bg-blue-700 bg-opacity-50 p-3 rounded border border-blue-500 transform transition-all duration-1000 ${
                  animateCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: '0.2s' }}>
                  <div className="text-xs text-blue-300 mb-2">Trade Volume</div>
                  <div className="flex items-end gap-1 h-16">
                    {[20, 45, 65, 40, 75, 55, 80].map((height, i) => (
                      <div 
                        key={i}
                        className="flex-1 bg-gradient-to-t from-blue-400 to-blue-300 rounded-sm transition-all duration-1000"
                        style={{ 
                          height: animateCards ? `${height}%` : '0%',
                          transitionDelay: `${0.4 + i * 0.06}s`
                        }}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Pie Chart & Line Chart */}
                <div className="grid grid-cols-2 gap-2">
                  {/* Donut Chart */}
                  <div className={`bg-blue-700 bg-opacity-50 p-3 rounded border border-blue-500 flex flex-col items-center justify-center h-24 transform transition-all duration-1000 ${
                    animateCards ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
                  style={{ transitionDelay: '0.5s' }}>
                    <div className="text-xs text-blue-300 mb-2">Top Sources</div>
                    <div className="relative w-16 h-16">
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="45" 
                          fill="none" 
                          stroke="#60a5fa" 
                          strokeWidth="8"
                          strokeDasharray={`${animateCards ? '84.8' : '0'} 282.6`}
                          className="transition-all duration-1000"
                          style={{ transitionDelay: '0.6s' }}
                        />
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="45" 
                          fill="none" 
                          stroke="#93c5fd" 
                          strokeWidth="8"
                          strokeDasharray={`${animateCards ? '94.2' : '0'} 282.6`}
                          strokeDashoffset={animateCards ? '-84.8' : '0'}
                          className="transition-all duration-1000"
                          style={{ transitionDelay: '0.7s' }}
                        />
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="45" 
                          fill="none" 
                          stroke="#3b82f6" 
                          strokeWidth="8"
                          strokeDasharray={`${animateCards ? '103.6' : '0'} 282.6`}
                          strokeDashoffset={animateCards ? '-179' : '0'}
                          className="transition-all duration-1000"
                          style={{ transitionDelay: '0.8s' }}
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Mini Line Chart */}
                  <div className={`bg-blue-700 bg-opacity-50 p-3 rounded border border-blue-500 transform transition-all duration-1000 ${
                    animateCards ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}
                  style={{ transitionDelay: '0.6s' }}>
                    <div className="text-xs text-blue-300 mb-2">Trend</div>
                    <svg viewBox="0 0 100 30" className="w-full h-12">
                      <polyline
                        points={animateCards ? "0,20 15,12 30,18 45,8 60,14 75,5 90,10" : "0,20 15,20 30,20 45,20 60,20 75,20 90,20"}
                        fill="none"
                        stroke="#60a5fa"
                        strokeWidth="2"
                        className="transition-all duration-1000"
                        style={{ transitionDelay: '0.7s' }}
                      />
                      <circle 
                        cx={animateCards ? "90" : "0"}
                        cy={animateCards ? "10" : "20"}
                        r="2"
                        fill="#93c5fd"
                        className="transition-all duration-1000"
                        style={{ transitionDelay: '0.8s' }}
                      />
                    </svg>
                  </div>
                </div>

                {/* Status Indicator */}
                <div className={`bg-blue-700 bg-opacity-50 p-3 rounded border border-blue-500 flex items-center justify-between transform transition-all duration-1000 ${
                  animateCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                }`}
                style={{ transitionDelay: '0.9s' }}>
                  <span className="text-xs text-blue-300">Data Status</span>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${animateCards ? 'bg-green-400' : 'bg-gray-400'} animate-pulse`}></div>
                    <span className="text-xs text-blue-200 font-semibold">Live Updates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  )
}
