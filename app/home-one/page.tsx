import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Stats from '@/components/Stats'
import Services from '@/components/Services'
import Testimonials from '@/components/Testimonials'
import CTA from '@/components/CTA'
import WhyChooseUs from '@/components/WhyChooseUs'
import CounterStats from '@/components/CounterStats'
import TabsSection from '@/components/TabsSection'
import PlatformSolutions from '@/components/PlatformSolutions'
import GlobalTradeIntelligence from '@/components/GlobalTradeIntelligence'

export const metadata = {
  title: 'Home One - Mexico Import Export Intelligence',
  description: 'Comprehensive trade data and market intelligence for Mexico import export businesses.',
}

export default function HomeOne() {
  return (
    <main className="w-full">
      <Header />
      
      {/* Vector Banner Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 overflow-hidden">
        {/* Animated Background Vectors */}
        <div className="absolute inset-0 opacity-10">
          <svg className="absolute top-10 left-10 w-32 h-32 animate-pulse" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="40" className="text-white" />
          </svg>
          <svg className="absolute top-40 right-20 w-24 h-24 animate-bounce" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,10 90,90 10,90" className="text-white" />
          </svg>
          <svg className="absolute bottom-20 left-1/4 w-20 h-20 animate-spin" style={{animationDuration: '10s'}} viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="25" width="50" height="50" className="text-white" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Global Trade Intelligence at Your Fingertips
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8">
                Access comprehensive import-export data from 190+ countries. Make informed decisions with real-time market insights and competitive intelligence.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>70M+ Shipments</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Daily Updates</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>190+ Countries</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-lg">
                  Get Started Free
                </button>
                <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors">
                  Watch Demo
                </button>
              </div>
            </div>

            {/* Right Vector Illustration */}
            <div className="relative">
              <svg viewBox="0 0 500 400" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  {/* Gradient Definitions */}
                  <linearGradient id="globeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="50%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                  <linearGradient id="containerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                  <linearGradient id="airplaneGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                  <linearGradient id="shipGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                  <linearGradient id="chartGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                  <linearGradient id="chartGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                  <linearGradient id="pieGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                  <linearGradient id="pieGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="50%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                </defs>

                {/* Globe/World with pulsing animation */}
                <circle cx="250" cy="200" r="120" fill="url(#globeGradient)" opacity="0.15" className="animate-pulse" />
                <circle cx="250" cy="200" r="100" fill="none" stroke="#60A5FA" strokeWidth="2" strokeDasharray="5,5">
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="rotate"
                    from="0 250 200"
                    to="360 250 200"
                    dur="20s"
                    repeatCount="indefinite"
                  />
                </circle>
                
                {/* Pie Chart - Top Left */}
                <g transform="translate(40, 30)">
                  <circle cx="35" cy="35" r="30" fill="white" opacity="0.9" />
                  <path d="M 35 35 L 35 5 A 30 30 0 0 1 60 50 Z" fill="url(#pieGradient1)" opacity="0.9">
                    <animateTransform
                      attributeName="transform"
                      attributeType="XML"
                      type="rotate"
                      from="0 35 35"
                      to="360 35 35"
                      dur="8s"
                      repeatCount="indefinite"
                    />
                  </path>
                  <path d="M 35 35 L 60 50 A 30 30 0 0 1 20 60 Z" fill="url(#pieGradient2)" opacity="0.8">
                    <animateTransform
                      attributeName="transform"
                      attributeType="XML"
                      type="rotate"
                      from="0 35 35"
                      to="360 35 35"
                      dur="8s"
                      repeatCount="indefinite"
                    />
                  </path>
                  <circle cx="35" cy="35" r="18" fill="white" opacity="0.95" />
                  <text x="35" y="32" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#3B82F6">70M</text>
                  <text x="35" y="42" textAnchor="middle" fontSize="6" fill="#6366F1">Records</text>
                </g>

                {/* Line Graph - Top Right */}
                <g transform="translate(380, 30)">
                  <rect x="0" y="0" width="100" height="70" fill="white" opacity="0.9" rx="4" />
                  <polyline
                    points="10,50 25,40 40,45 55,30 70,35 85,20"
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  >
                    <animate
                      attributeName="stroke-dasharray"
                      from="0,200"
                      to="200,0"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </polyline>
                  <circle cx="10" cy="50" r="3" fill="#3B82F6" className="animate-pulse" />
                  <circle cx="25" cy="40" r="3" fill="#6366F1" className="animate-pulse" style={{animationDelay: '0.2s'}} />
                  <circle cx="40" cy="45" r="3" fill="#A855F7" className="animate-pulse" style={{animationDelay: '0.4s'}} />
                  <circle cx="55" cy="30" r="3" fill="#3B82F6" className="animate-pulse" style={{animationDelay: '0.6s'}} />
                  <circle cx="70" cy="35" r="3" fill="#6366F1" className="animate-pulse" style={{animationDelay: '0.8s'}} />
                  <circle cx="85" cy="20" r="3" fill="#A855F7" className="animate-pulse" style={{animationDelay: '1s'}} />
                  <text x="50" y="65" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#3B82F6">Growth +45%</text>
                </g>

                {/* Stat Card 1 - Bottom Left */}
                <g transform="translate(20, 320)">
                  <rect x="0" y="0" width="80" height="50" fill="url(#chartGradient1)" opacity="0.9" rx="6" className="animate-pulse" style={{animationDuration: '3s'}} />
                  <text x="40" y="22" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">190+</text>
                  <text x="40" y="36" textAnchor="middle" fontSize="8" fill="white" opacity="0.9">Countries</text>
                </g>

                {/* Stat Card 2 - Bottom Center-Left */}
                <g transform="translate(110, 320)">
                  <rect x="0" y="0" width="80" height="50" fill="url(#chartGradient2)" opacity="0.9" rx="6" className="animate-pulse" style={{animationDuration: '3s', animationDelay: '0.5s'}} />
                  <text x="40" y="22" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">24/7</text>
                  <text x="40" y="36" textAnchor="middle" fontSize="8" fill="white" opacity="0.9">Updates</text>
                </g>

                {/* Stat Card 3 - Bottom Center-Right */}
                <g transform="translate(310, 320)">
                  <rect x="0" y="0" width="80" height="50" fill="url(#pieGradient1)" opacity="0.9" rx="6" className="animate-pulse" style={{animationDuration: '3s', animationDelay: '1s'}} />
                  <text x="40" y="22" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">99.9%</text>
                  <text x="40" y="36" textAnchor="middle" fontSize="8" fill="white" opacity="0.9">Accuracy</text>
                </g>

                {/* Stat Card 4 - Bottom Right */}
                <g transform="translate(400, 320)">
                  <rect x="0" y="0" width="80" height="50" fill="url(#pieGradient2)" opacity="0.9" rx="6" className="animate-pulse" style={{animationDuration: '3s', animationDelay: '1.5s'}} />
                  <text x="40" y="22" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">5K+</text>
                  <text x="40" y="36" textAnchor="middle" fontSize="8" fill="white" opacity="0.9">Companies</text>
                </g>

                {/* Shipping Container with pulse */}
                <g transform="translate(150, 150)" className="animate-pulse" style={{animationDuration: '2s', animationDelay: '0.5s'}}>
                  <rect x="0" y="0" width="80" height="60" fill="url(#containerGradient)" rx="4" />
                  <rect x="5" y="5" width="70" height="50" fill="#3B82F6" opacity="0.8" rx="2" />
                  <line x1="40" y1="5" x2="40" y2="55" stroke="#1E40AF" strokeWidth="2" />
                  <line x1="5" y1="30" x2="75" y2="30" stroke="#1E40AF" strokeWidth="2" />
                </g>

                {/* Airplane with floating animation */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="translate"
                    values="320 80; 320 70; 320 80"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                  <path d="M 0 10 L 30 10 L 35 0 L 40 10 L 50 10 L 50 15 L 40 15 L 35 25 L 30 15 L 0 15 Z" fill="url(#airplaneGradient)" />
                  <circle cx="15" cy="12.5" r="3" fill="#A855F7" className="animate-pulse" />
                </g>

                {/* Ship with wave animation */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="translate"
                    values="50 280; 50 275; 50 280"
                    dur="4s"
                    repeatCount="indefinite"
                  />
                  <path d="M 10 0 L 70 0 L 80 20 L 0 20 Z" fill="url(#shipGradient)" />
                  <rect x="20" y="-15" width="40" height="15" fill="#3B82F6" />
                  <rect x="30" y="-30" width="20" height="15" fill="#60A5FA" />
                </g>

                {/* Data Points with ping animation */}
                <g>
                  <circle cx="100" cy="100" r="8" fill="#3B82F6" opacity="0.8" />
                  <circle cx="100" cy="100" r="8" fill="#3B82F6" className="animate-ping" style={{animationDelay: '0.3s'}} />
                </g>
                <g>
                  <circle cx="400" cy="150" r="8" fill="#6366F1" opacity="0.8" />
                  <circle cx="400" cy="150" r="8" fill="#6366F1" className="animate-ping" style={{animationDelay: '0.6s'}} />
                </g>
                <g>
                  <circle cx="350" cy="300" r="8" fill="#A855F7" opacity="0.8" />
                  <circle cx="350" cy="300" r="8" fill="#A855F7" className="animate-ping" style={{animationDelay: '0.9s'}} />
                </g>
                <g>
                  <circle cx="150" cy="320" r="8" fill="#3B82F6" opacity="0.8" />
                  <circle cx="150" cy="320" r="8" fill="#3B82F6" className="animate-ping" style={{animationDelay: '1.2s'}} />
                </g>
                
                {/* Connection Lines with animated stroke */}
                <line x1="250" y1="200" x2="100" y2="100" stroke="#3B82F6" strokeWidth="2" strokeDasharray="4,4" opacity="0.6">
                  <animate attributeName="stroke-dashoffset" from="0" to="8" dur="1s" repeatCount="indefinite" />
                </line>
                <line x1="250" y1="200" x2="400" y2="150" stroke="#6366F1" strokeWidth="2" strokeDasharray="4,4" opacity="0.6">
                  <animate attributeName="stroke-dashoffset" from="0" to="8" dur="1s" repeatCount="indefinite" />
                </line>
                <line x1="250" y1="200" x2="350" y2="300" stroke="#A855F7" strokeWidth="2" strokeDasharray="4,4" opacity="0.6">
                  <animate attributeName="stroke-dashoffset" from="0" to="8" dur="1s" repeatCount="indefinite" />
                </line>
                <line x1="250" y1="200" x2="150" y2="320" stroke="#3B82F6" strokeWidth="2" strokeDasharray="4,4" opacity="0.6">
                  <animate attributeName="stroke-dashoffset" from="0" to="8" dur="1s" repeatCount="indefinite" />
                </line>

                {/* Document/Report Icon with pulse */}
                <g transform="translate(70, 180)" className="animate-pulse" style={{animationDuration: '2s'}}>
                  <rect x="0" y="0" width="40" height="50" fill="white" rx="2" />
                  <line x1="5" y1="10" x2="35" y2="10" stroke="#3B82F6" strokeWidth="2" />
                  <line x1="5" y1="20" x2="35" y2="20" stroke="#6366F1" strokeWidth="2" />
                  <line x1="5" y1="30" x2="25" y2="30" stroke="#A855F7" strokeWidth="2" />
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>
      
      {/* Counter Stats Section */}
      <CounterStats />

      {/* Search Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Search Trade Data
            </h2>
            <p className="text-lg text-gray-600">
              Find import-export shipments by importer, product, or description
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Importer Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Importer
                  </div>
                </label>
                <input
                  type="text"
                  placeholder="Enter importer name"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                />
              </div>

              {/* Product Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    Product
                  </div>
                </label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                />
              </div>

              {/* Product Description Field */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Product Description
                  </div>
                </label>
                <input
                  type="text"
                  placeholder="Enter product description"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="flex justify-center">
              <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-3">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search Trade Data
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Real-time Data</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Accurate Results</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Instant Access</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <TabsSection />

      {/* Platform Solutions Section */}
      <PlatformSolutions />

      {/* Global Trade Intelligence Section */}
      <GlobalTradeIntelligence />




      {/* Hero Section */}
      
      
      {/* Stats Section */}
      
      
      
      
     
      
      
      
      {/* Testimonials Section */}
      
      
      {/* CTA Section */}
      <CTA />
      
      <Footer />
    </main>
  )
}
