import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  title: '404 - Page Not Found | Philippines Import Export Intelligence',
  description: 'The page you are looking for could not be found.',
}

export default function NotFound() {
  return (
    <main className="w-full">
      <Header />
      
      {/* 404 Hero Section */}
      <section className="relative min-h-screen py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 overflow-hidden flex items-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <svg className="absolute top-20 left-10 w-32 h-32 animate-pulse" viewBox="0 0 100 100" fill="currentColor">
            <circle cx="50" cy="50" r="40" className="text-white" />
          </svg>
          <svg className="absolute top-40 right-20 w-24 h-24 animate-bounce" viewBox="0 0 100 100" fill="currentColor">
            <polygon points="50,10 90,90 10,90" className="text-white" />
          </svg>
          <svg className="absolute bottom-20 left-1/4 w-20 h-20 animate-spin" style={{animationDuration: '10s'}} viewBox="0 0 100 100" fill="currentColor">
            <rect x="25" y="25" width="50" height="50" className="text-white" />
          </svg>
          <svg className="absolute bottom-40 right-1/4 w-28 h-28 animate-pulse" viewBox="0 0 100 100" fill="currentColor">
            <circle cx="50" cy="50" r="30" className="text-white" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white text-center lg:text-left">
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-semibold backdrop-blur-sm">
                  Error 404
                </span>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6">
                Oops!
              </h1>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Page Not Found
              </h2>
              
              <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-xl">
                The trade route you're looking for seems to have been redirected. This page might have been moved, deleted, or perhaps never existed.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Link href="/">
                  <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    <span className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      Back to Home
                    </span>
                  </button>
                </Link>
                
                <Link href="/search-live-data">
                  <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all">
                    <span className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      Search Data
                    </span>
                  </button>
                </Link>
              </div>

              {/* Quick Links */}
              <div className="mt-12">
                <p className="text-blue-200 mb-4 text-sm font-semibold">Popular Pages:</p>
                <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                  <Link href="/import-data">
                    <span className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm backdrop-blur-sm transition cursor-pointer">
                      Import Data
                    </span>
                  </Link>
                  <Link href="/export-data">
                    <span className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm backdrop-blur-sm transition cursor-pointer">
                      Export Data
                    </span>
                  </Link>
                  <Link href="/pricing">
                    <span className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm backdrop-blur-sm transition cursor-pointer">
                      Pricing
                    </span>
                  </Link>
                  <Link href="/about-us">
                    <span className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm backdrop-blur-sm transition cursor-pointer">
                      About Us
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right - Creative Illustration */}
            <div className="relative">
              <svg viewBox="0 0 600 600" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                  <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                  <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                </defs>

                {/* Large 404 Numbers */}
                <text x="50%" y="35%" textAnchor="middle" fontSize="180" fontWeight="bold" fill="url(#grad1)" opacity="0.9" className="animate-pulse">
                  404
                </text>

                {/* Floating Search Icon */}
                <g className="animate-bounce" style={{animationDuration: '2s'}}>
                  <circle cx="150" cy="200" r="40" fill="url(#grad2)" opacity="0.9" />
                  <path d="M 150 180 L 150 220 M 130 200 L 170 200" stroke="white" strokeWidth="6" strokeLinecap="round" />
                  <line x1="180" y1="230" x2="200" y2="250" stroke="url(#grad2)" strokeWidth="8" strokeLinecap="round" />
                </g>

                {/* Floating Container Icon */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="translate"
                    values="0 0; 0 -15; 0 0"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                  <rect x="420" y="180" width="70" height="50" fill="url(#grad3)" rx="4" opacity="0.9" />
                  <line x1="455" y1="180" x2="455" y2="230" stroke="#1E40AF" strokeWidth="3" />
                  <line x1="420" y1="205" x2="490" y2="205" stroke="#1E40AF" strokeWidth="3" />
                </g>

                {/* Floating Ship */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="translate"
                    values="0 0; 0 10; 0 0"
                    dur="4s"
                    repeatCount="indefinite"
                  />
                  <path d="M 200 400 L 280 400 L 290 430 L 190 430 Z" fill="url(#grad1)" opacity="0.9" />
                  <rect x="220" y="380" width="40" height="20" fill="#60A5FA" opacity="0.8" />
                </g>

                {/* Question Mark */}
                <g className="animate-pulse" style={{animationDuration: '2.5s'}}>
                  <circle cx="480" cy="450" r="45" fill="white" opacity="0.2" />
                  <text x="480" y="475" textAnchor="middle" fontSize="60" fontWeight="bold" fill="white">
                    ?
                  </text>
                </g>

                {/* Floating Documents */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="translate"
                    values="0 0; 10 -10; 0 0"
                    dur="3.5s"
                    repeatCount="indefinite"
                  />
                  <rect x="100" y="450" width="50" height="65" fill="white" rx="4" opacity="0.9" />
                  <line x1="110" y1="470" x2="140" y2="470" stroke="url(#grad1)" strokeWidth="3" strokeLinecap="round" />
                  <line x1="110" y1="485" x2="140" y2="485" stroke="url(#grad2)" strokeWidth="3" strokeLinecap="round" />
                  <line x1="110" y1="500" x2="130" y2="500" stroke="url(#grad3)" strokeWidth="3" strokeLinecap="round" />
                </g>

                {/* Connection Lines */}
                <line x1="300" y1="250" x2="150" y2="200" stroke="#60A5FA" strokeWidth="2" strokeDasharray="5,5" opacity="0.5">
                  <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
                </line>
                <line x1="300" y1="250" x2="450" y2="205" stroke="#A855F7" strokeWidth="2" strokeDasharray="5,5" opacity="0.5">
                  <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
                </line>

                {/* Data Points */}
                <circle cx="350" cy="320" r="8" fill="#60A5FA" opacity="0.8">
                  <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="250" cy="350" r="8" fill="#A855F7" opacity="0.8">
                  <animate attributeName="r" values="8;12;8" dur="2s" begin="0.5s" repeatCount="indefinite" />
                </circle>
                <circle cx="380" cy="370" r="8" fill="#EC4899" opacity="0.8">
                  <animate attributeName="r" values="8;12;8" dur="2s" begin="1s" repeatCount="indefinite" />
                </circle>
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

      {/* Help Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Need Help Finding Something?</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our trade intelligence platform offers comprehensive data across multiple categories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <Link href="/import-data">
              <div className="group bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-blue-500">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Import Data</h4>
                <p className="text-gray-600 text-sm">Explore comprehensive import shipment records and market insights</p>
              </div>
            </Link>

            {/* Card 2 */}
            <Link href="/export-data">
              <div className="group bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-green-500">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Export Data</h4>
                <p className="text-gray-600 text-sm">Access detailed export trade data and analytics worldwide</p>
              </div>
            </Link>

            {/* Card 3 */}
            <Link href="/company-profile">
              <div className="group bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-purple-500">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Companies</h4>
                <p className="text-gray-600 text-sm">Discover company profiles and their trading activities</p>
              </div>
            </Link>

            {/* Card 4 */}
            <Link href="/pricing">
              <div className="group bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-orange-500">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Pricing Plans</h4>
                <p className="text-gray-600 text-sm">View our subscription plans and choose what fits you</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
