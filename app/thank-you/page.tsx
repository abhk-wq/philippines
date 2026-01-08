import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Thank You | Philippines Import Export Intelligence',
  description: 'Thank you for contacting us. We will get back to you soon.',
}

export default function ThankYou() {
  return (
    <main className="w-full">
      <Header />
      
      {/* Thank You Hero Section */}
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
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full animate-bounce">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                Thank You!
              </h1>
              
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Your Message Has Been Received
              </h2>
              
              <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-xl">
                We appreciate you reaching out to us. Our team will review your inquiry and get back to you within 24 hours. Meanwhile, explore our comprehensive trade intelligence platform.
              </p>

              {/* What's Next Section */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8">
                <h3 className="text-xl font-bold mb-4">What happens next?</h3>
                <ul className="space-y-3 text-left">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-blue-100">Our team reviews your message immediately</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-blue-100">You'll receive a response within 24 hours</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-blue-100">Get personalized solutions for your business needs</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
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
                      Explore Data
                    </span>
                  </button>
                </Link>
              </div>
            </div>

            {/* Right - Creative Illustration */}
            <div className="relative">
              <svg viewBox="0 0 600 600" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="successGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#34D399" />
                  </linearGradient>
                  <linearGradient id="successGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                  <linearGradient id="successGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                </defs>

                {/* Large Check Circle */}
                <circle cx="300" cy="250" r="120" fill="url(#successGrad1)" opacity="0.9" className="animate-pulse">
                  <animate attributeName="r" values="120;130;120" dur="2s" repeatCount="indefinite" />
                </circle>
                
                {/* Check Mark */}
                <path d="M 240 250 L 280 290 L 360 210" stroke="white" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" fill="none" className="animate-pulse" />

                {/* Floating Email Icon */}
                <g className="animate-bounce" style={{animationDuration: '2s'}}>
                  <rect x="100" y="150" width="80" height="60" rx="8" fill="url(#successGrad2)" opacity="0.9" />
                  <path d="M 100 150 L 140 180 L 180 150" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <line x1="105" y1="195" x2="130" y2="195" stroke="white" strokeWidth="3" strokeLinecap="round" />
                  <line x1="105" y1="205" x2="150" y2="205" stroke="white" strokeWidth="3" strokeLinecap="round" />
                </g>

                {/* Floating Calendar/Schedule Icon */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="translate"
                    values="0 0; 0 -15; 0 0"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                  <rect x="420" y="180" width="80" height="70" rx="8" fill="url(#successGrad3)" opacity="0.9" />
                  <rect x="430" y="165" width="15" height="20" rx="4" fill="white" />
                  <rect x="465" y="165" width="15" height="20" rx="4" fill="white" />
                  <line x1="435" y1="210" x2="475" y2="210" stroke="white" strokeWidth="3" strokeLinecap="round" />
                  <line x1="435" y1="225" x2="465" y2="225" stroke="white" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="485" cy="225" r="4" fill="white" />
                </g>

                {/* Floating Stars/Sparkles */}
                <g className="animate-pulse" style={{animationDuration: '1.5s'}}>
                  <path d="M 480 100 L 485 115 L 500 120 L 485 125 L 480 140 L 475 125 L 460 120 L 475 115 Z" fill="white" opacity="0.8" />
                </g>
                <g className="animate-pulse" style={{animationDuration: '2s', animationDelay: '0.5s'}}>
                  <path d="M 120 380 L 125 395 L 140 400 L 125 405 L 120 420 L 115 405 L 100 400 L 115 395 Z" fill="white" opacity="0.8" />
                </g>
                <g className="animate-pulse" style={{animationDuration: '1.8s', animationDelay: '1s'}}>
                  <path d="M 520 380 L 525 390 L 535 395 L 525 400 L 520 410 L 515 400 L 505 395 L 515 390 Z" fill="white" opacity="0.8" />
                </g>

                {/* Floating Document with Check */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="translate"
                    values="0 0; 10 -10; 0 0"
                    dur="3.5s"
                    repeatCount="indefinite"
                  />
                  <rect x="110" y="430" width="70" height="90" fill="white" rx="6" opacity="0.95" />
                  <circle cx="145" cy="465" r="18" fill="#10B981" />
                  <path d="M 138 465 L 143 470 L 152 461" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <line x1="120" y1="495" x2="170" y2="495" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
                  <line x1="120" y1="505" x2="160" y2="505" stroke="#6366F1" strokeWidth="3" strokeLinecap="round" />
                </g>

                {/* Floating Bell/Notification */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="translate"
                    values="0 0; 0 12; 0 0"
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                  <path d="M 430 420 Q 430 400 445 400 Q 460 400 460 420 L 465 450 Q 465 460 455 460 L 435 460 Q 425 460 425 450 Z" fill="url(#successGrad2)" opacity="0.9" />
                  <rect x="443" y="390" width="4" height="10" rx="2" fill="url(#successGrad2)" />
                  <ellipse cx="445" cy="463" rx="15" ry="5" fill="url(#successGrad2)" opacity="0.6" />
                  <circle cx="463" cy="415" r="8" fill="#EF4444" />
                  <text x="463" y="419" textAnchor="middle" fontSize="10" fontWeight="bold" fill="white">1</text>
                </g>

                {/* Success Rings */}
                <circle cx="300" cy="250" r="150" stroke="white" strokeWidth="3" fill="none" opacity="0.3" strokeDasharray="10,10">
                  <animate attributeName="r" values="150;170;150" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.3;0.1;0.3" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="300" cy="250" r="180" stroke="white" strokeWidth="2" fill="none" opacity="0.2" strokeDasharray="10,10">
                  <animate attributeName="r" values="180;200;180" dur="3s" begin="0.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.2;0.05;0.2" dur="3s" begin="0.5s" repeatCount="indefinite" />
                </circle>

                {/* Connection Lines */}
                <line x1="180" y1="180" x2="230" y2="210" stroke="white" strokeWidth="2" strokeDasharray="5,5" opacity="0.4">
                  <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
                </line>
                <line x1="420" y1="210" x2="360" y2="230" stroke="white" strokeWidth="2" strokeDasharray="5,5" opacity="0.4">
                  <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
                </line>
                <line x1="180" y1="470" x2="250" y2="330" stroke="white" strokeWidth="2" strokeDasharray="5,5" opacity="0.4">
                  <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
                </line>
                <line x1="430" y1="440" x2="360" y2="320" stroke="white" strokeWidth="2" strokeDasharray="5,5" opacity="0.4">
                  <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
                </line>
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

      {/* Quick Access Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">While You Wait, Explore Our Platform</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover powerful trade intelligence tools and insights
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
                <p className="text-gray-600 text-sm">Access 70M+ import shipment records from 190+ countries</p>
                <div className="mt-4 text-blue-600 font-semibold text-sm group-hover:translate-x-2 transition-transform inline-flex items-center gap-1">
                  Explore Now
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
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
                <p className="text-gray-600 text-sm">Detailed export analytics with real-time market trends</p>
                <div className="mt-4 text-green-600 font-semibold text-sm group-hover:translate-x-2 transition-transform inline-flex items-center gap-1">
                  View Data
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Card 3 */}
            <Link href="/pricing">
              <div className="group bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-purple-500">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Pricing Plans</h4>
                <p className="text-gray-600 text-sm">Choose the perfect plan for your business needs</p>
                <div className="mt-4 text-purple-600 font-semibold text-sm group-hover:translate-x-2 transition-transform inline-flex items-center gap-1">
                  View Plans
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>

            {/* Card 4 */}
            <Link href="/about-us">
              <div className="group bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-orange-500">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">About Us</h4>
                <p className="text-gray-600 text-sm">Learn about our mission and how we can help you</p>
                <div className="mt-4 text-orange-600 font-semibold text-sm group-hover:translate-x-2 transition-transform inline-flex items-center gap-1">
                  Learn More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Trusted by Businesses Worldwide</h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">70M+</div>
              <div className="text-gray-600 font-medium">Shipment Records</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">190+</div>
              <div className="text-gray-600 font-medium">Countries Covered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">5K+</div>
              <div className="text-gray-600 font-medium">Active Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-gray-600 font-medium">Data Updates</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
