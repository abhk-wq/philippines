import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTA from '@/components/CTA' 
import AIOverview from '@/components/AIOverview'

export const metadata = {
  title: 'API Access - Philippines Trade Data',
  description: 'Access comprehensive trade data through our powerful API. Integrate Philippines import-export intelligence into your applications.',
}

export default function APIAccess() {
  return (
    <main className="w-full">
      <Header />
      
      {/* Hero Banner with Animations */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {/* Dotted Pattern */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}></div>
          
          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
          
          {/* Animated Blur Circles */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-soft-light filter blur-3xl opacity-40 animate-pulse"></div>
          <div className="absolute top-20 right-0 w-96 h-96 bg-indigo-400 rounded-full mix-blend-soft-light filter blur-3xl opacity-40 animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-purple-400 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-pulse" style={{animationDelay: '2s'}}></div>
          
          {/* Animated SVG Shapes */}
          <svg className="absolute top-20 left-10 w-32 h-32 text-white opacity-10 animate-pulse" fill="currentColor" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" />
          </svg>
          <svg className="absolute bottom-20 right-16 w-24 h-24 text-white opacity-10 animate-bounce" fill="currentColor" viewBox="0 0 100 100" style={{animationDuration: '3s'}}>
            <polygon points="50,10 90,90 10,90" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Powerful API Access
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8">
              Integrate comprehensive trade data directly into your applications with our robust and developer-friendly API
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Get API Key
              </button>
              <button className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                View Documentation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Access Data Anywhere, Anytime Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {/* Diagonal Line Pattern */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 35px,
              rgba(59, 130, 246, 0.4) 35px,
              rgba(59, 130, 246, 0.4) 37px
            ), repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 35px,
              rgba(99, 102, 241, 0.3) 35px,
              rgba(99, 102, 241, 0.3) 37px
            )`
          }}></div>
          
          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
          
          {/* Dotted Pattern */}
          <div className="absolute inset-0 opacity-15" style={{
            backgroundImage: 'radial-gradient(circle, rgba(59,130,246,0.4) 1.5px, transparent 1.5px)',
            backgroundSize: '40px 40px'
          }}></div>
          
          {/* Large Floating Blur Circles */}
          <div className="absolute top-0 -left-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
          <div className="absolute top-40 right-10 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute -bottom-10 -right-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-pulse" style={{animationDelay: '2.5s'}}></div>
          
          {/* Medium Blur Circles */}
          <div className="absolute top-1/2 left-20 w-48 h-48 bg-cyan-200 rounded-full mix-blend-multiply filter blur-2xl opacity-25 animate-pulse" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-indigo-200 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse" style={{animationDelay: '1.8s'}}></div>
          
          {/* Animated Icons */}
          <div className="absolute top-20 right-1/4 text-blue-200 opacity-30 animate-bounce" style={{animationDuration: '4s'}}>
            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </div>
          <div className="absolute bottom-20 left-1/4 text-blue-200 opacity-30 animate-pulse">
            <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Access Data Anywhere, Anytime
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Our API is designed for the modern, mobile-first world. Access comprehensive trade intelligence from any device, anywhere in the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Cloud-Based Infrastructure */}
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-blue-500 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Cloud-Based</h3>
              <p className="text-gray-600">
                Fully hosted on enterprise-grade cloud infrastructure with global edge locations for lightning-fast response times worldwide.
              </p>
            </div>

            {/* Cross-Platform Support */}
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-blue-500 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Multi-Platform</h3>
              <p className="text-gray-600">
                Compatible with all major programming languages and platforms. Build on iOS, Android, Web, Desktop, or IoT devices.
              </p>
            </div>

            {/* 24/7 Availability */}
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-blue-500 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">24/7 Uptime</h3>
              <p className="text-gray-600">
                99.9% uptime SLA with redundant systems and automatic failover. Your data is always available when you need it.
              </p>
            </div>

            {/* Real-Time Sync */}
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-blue-500 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Real-Time Data</h3>
              <p className="text-gray-600">
                Access the latest trade data with real-time updates. Our systems process and deliver new information within minutes.
              </p>
            </div>

            {/* Global CDN */}
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-blue-500 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Global Reach</h3>
              <p className="text-gray-600">
                Distributed across multiple regions worldwide. Experience low latency regardless of your location on the globe.
              </p>
            </div>

            {/* Offline Capability */}
            <div className="bg-white rounded-xl p-8 border border-gray-200 hover:border-blue-500 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Caching Support</h3>
              <p className="text-gray-600">
                Built-in caching mechanisms and offline support. Download data for offline analysis and reduce API calls.
              </p>
            </div>
          </div>

          {/* Devices Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Seamless Integration Across All Devices</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 mb-1">Desktop Applications</h4>
                    <p className="text-gray-600">Build powerful desktop applications on Windows, macOS, or Linux with our comprehensive API</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 mb-1">Mobile Apps</h4>
                    <p className="text-gray-600">Create native iOS and Android apps with full trade data access on-the-go</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 mb-1">Web Applications</h4>
                    <p className="text-gray-600">Integrate into any web framework - React, Vue, Angular, or vanilla JavaScript</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 mb-1">Server-Side Processing</h4>
                    <p className="text-gray-600">Perfect for backend services, data pipelines, and automated reporting systems</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="relative">
              {/* Device Mockup Illustration */}
              <div className="relative">
                {/* Laptop Screen */}
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-4 shadow-2xl border-2 border-gray-300">
                  <div className="bg-white rounded-md p-6 h-64 flex items-center justify-center border border-gray-200">
                    <div className="text-center">
                      <svg className="w-20 h-20 text-blue-600 mx-auto mb-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                      </svg>
                      <p className="text-blue-600 font-mono text-sm font-semibold">API Connected</p>
                    </div>
                  </div>
                </div>
                
                {/* Mobile Device */}
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-3 shadow-2xl border-2 border-gray-300 w-32">
                  <div className="bg-white rounded-2xl p-3 h-48 border border-gray-200">
                    <div className="flex flex-col items-center justify-center h-full">
                      <svg className="w-10 h-10 text-blue-600 mb-2 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <p className="text-blue-600 font-mono text-xs font-semibold">Mobile</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Our APIs Power Every Part of Global Trade Section */}
      <section className="relative py-20 bg-gradient-to-br from-white via-blue-50 to-indigo-50 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {/* Hexagon Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hexagons" x="0" y="0" width="50" height="43.4" patternUnits="userSpaceOnUse">
                  <polygon points="24.8,22 37.3,29.2 37.3,43.7 24.8,50.9 12.3,43.7 12.3,29.2" fill="none" stroke="rgba(59,130,246,0.4)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons)" />
            </svg>
          </div>
          
          {/* Circuit Board Pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(99,102,241,0.6)" strokeWidth="1" className="animate-pulse"/>
              <line x1="150" y1="0" x2="150" y2="100" stroke="rgba(59,130,246,0.6)" strokeWidth="1" className="animate-pulse" style={{animationDelay: '0.5s'}}/>
              <circle cx="100" cy="50" r="3" fill="rgba(59,130,246,0.8)" className="animate-ping"/>
            </svg>
          </div>
          
          {/* Animated Gradient Orbs */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-1/3 -right-40 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-pulse" style={{animationDelay: '1.5s'}}></div>
          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{animationDelay: '3s'}}></div>
          <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-pulse" style={{animationDelay: '0.8s'}}></div>
          
          {/* Floating Particles */}
          <div className="absolute top-20 left-20 w-2 h-2 bg-blue-400 rounded-full animate-ping opacity-60"></div>
          <div className="absolute top-40 right-1/3 w-2 h-2 bg-indigo-400 rounded-full animate-ping opacity-60" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-40 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-ping opacity-60" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 right-20 w-2 h-2 bg-cyan-400 rounded-full animate-ping opacity-60" style={{animationDelay: '1.5s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold border border-blue-200">
                Comprehensive API Solutions
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How Our APIs Power Every Part of <br/>
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent">Global Trade</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              From market research to supply chain optimization, our APIs provide the data foundation for intelligent trade decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Market Intelligence */}
            <div className="group relative bg-white rounded-2xl p-6 border border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="absolute -top-3 -right-3 w-20 h-20 bg-blue-200 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Market Intelligence</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Analyze market trends, identify opportunities, and track competitor activities with real-time trade data analytics.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    <span>Market share analysis</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    <span>Trend forecasting</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    <span>Competitive benchmarking</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Supply Chain Optimization */}
            <div className="group relative bg-white rounded-2xl p-6 border border-indigo-200 hover:border-indigo-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="absolute -top-3 -right-3 w-20 h-20 bg-indigo-200 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Supply Chain Optimization</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Streamline logistics, find reliable suppliers, and optimize shipping routes using comprehensive trade flow data.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></div>
                    <span>Supplier discovery & vetting</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></div>
                    <span>Route optimization</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></div>
                    <span>Cost reduction insights</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Risk Management */}
            <div className="group relative bg-white rounded-2xl p-6 border border-purple-200 hover:border-purple-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="absolute -top-3 -right-3 w-20 h-20 bg-purple-200 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Risk Management</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Identify potential risks, monitor compliance, and make informed decisions with comprehensive trade intelligence.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                    <span>Compliance monitoring</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                    <span>Partner verification</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                    <span>Fraud detection</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Development */}
            <div className="group relative bg-white rounded-2xl p-6 border border-cyan-200 hover:border-cyan-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="absolute -top-3 -right-3 w-20 h-20 bg-cyan-200 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Business Development</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Discover new business opportunities, identify potential partners, and expand into new markets with data-driven insights.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-cyan-600 rounded-full"></div>
                    <span>Lead generation</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-cyan-600 rounded-full"></div>
                    <span>Market entry planning</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-cyan-600 rounded-full"></div>
                    <span>Partnership opportunities</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Development */}
            <div className="group relative bg-white rounded-2xl p-6 border border-pink-200 hover:border-pink-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="absolute -top-3 -right-3 w-20 h-20 bg-pink-200 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-pink-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Product Development</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Understand customer demand, analyze product performance, and develop winning products based on market data.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-pink-600 rounded-full"></div>
                    <span>Demand analysis</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-pink-600 rounded-full"></div>
                    <span>Product trend tracking</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-pink-600 rounded-full"></div>
                    <span>Competitive analysis</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Customs & Compliance */}
            <div className="group relative bg-white rounded-2xl p-6 border border-emerald-200 hover:border-emerald-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="absolute -top-3 -right-3 w-20 h-20 bg-emerald-200 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Customs & Compliance</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Ensure regulatory compliance, automate documentation, and streamline customs clearance with accurate trade data.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div>
                    <span>HS code classification</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div>
                    <span>Tariff calculation</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div>
                    <span>Documentation automation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16">
            <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden">
              {/* Animated Background */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
              
              <div className="relative z-10 text-center">
                <div className="inline-flex items-center gap-2 mb-4">
                  <div className="flex -space-x-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/>
                      </svg>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 border-2 border-white flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/>
                      </svg>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"/>
                      </svg>
                    </div>
                  </div>
                  <span className="text-white/90 text-sm font-medium">Join 5,000+ businesses</span>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to Transform Your Trade Operations?
                </h3>
                <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                  Join thousands of businesses using our APIs to gain competitive advantages in global trade
                </p>
                
                <div className="flex flex-wrap gap-4 justify-center">
                  <button className="group px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2">
                    <span>Start Free Trial</span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                  <button className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all backdrop-blur-sm">
                    Schedule a Demo
                  </button>
                </div>
                
                <div className="mt-8 flex items-center justify-center gap-6 text-sm text-white/80">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>No credit card required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>14-day free trial</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APIs Built for Data-Driven Trade Decisions Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}></div>
          
          {/* Animated Gradient Orbs */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
          <div className="absolute top-1/3 -right-40 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-35 animate-pulse" style={{animationDelay: '1.5s'}}></div>
          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{animationDelay: '3s'}}></div>
          
          {/* Floating Code Symbols */}
          <div className="absolute top-20 left-20 text-blue-300/30 font-mono text-4xl animate-pulse">{`{}`}</div>
          <div className="absolute top-40 right-32 text-indigo-300/30 font-mono text-3xl animate-pulse" style={{animationDelay: '1s'}}>{`</>`}</div>
          <div className="absolute bottom-40 left-1/4 text-purple-300/30 font-mono text-5xl animate-pulse" style={{animationDelay: '2s'}}>{`[]`}</div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 backdrop-blur-sm rounded-full border border-blue-200 mb-6">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
              <span className="text-blue-600 text-sm font-semibold">Developer-First API Platform</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              APIs Built for <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent">Data-Driven</span><br/>
              Trade Decisions
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Connect to real-time trade intelligence through our powerful REST API endpoints. Built with developers in mind.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Side - Code Terminal Mockup */}
            <div className="relative">
              {/* Main Terminal */}
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl border border-gray-700 overflow-hidden">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-800/50 border-b border-gray-700">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-gray-400 text-xs font-mono">api-request.js</span>
                  </div>
                </div>

                {/* Terminal Content */}
                <div className="p-6 font-mono text-sm overflow-x-auto">
                  {/* Request */}
                  <div className="mb-4">
                    <div className="flex items-start gap-2 mb-2">
                      <span className="text-gray-500 select-none">1</span>
                      <span className="text-purple-400">const</span>
                      <span className="text-blue-300"> response</span>
                      <span className="text-gray-400"> = </span>
                      <span className="text-purple-400">await</span>
                      <span className="text-yellow-300"> fetch</span>
                      <span className="text-gray-400">(</span>
                    </div>
                    <div className="flex items-start gap-2 mb-2 ml-6">
                      <span className="text-gray-500 select-none">2</span>
                      <span className="text-green-400">'https://api.tradedata.com/v1/shipments'</span>
                      <span className="text-gray-400">,</span>
                    </div>
                    <div className="flex items-start gap-2 mb-2 ml-6">
                      <span className="text-gray-500 select-none">3</span>
                      <span className="text-gray-400">{'{'}</span>
                    </div>
                    <div className="flex items-start gap-2 mb-2 ml-12">
                      <span className="text-gray-500 select-none">4</span>
                      <span className="text-blue-300">headers</span>
                      <span className="text-gray-400">: {'{'}</span>
                    </div>
                    <div className="flex items-start gap-2 mb-2 ml-16">
                      <span className="text-gray-500 select-none">5</span>
                      <span className="text-green-400">'Authorization'</span>
                      <span className="text-gray-400">: </span>
                      <span className="text-green-400">'Bearer YOUR_API_KEY'</span>
                    </div>
                    <div className="flex items-start gap-2 mb-2 ml-12">
                      <span className="text-gray-500 select-none">6</span>
                      <span className="text-gray-400">{'}'}</span>
                    </div>
                    <div className="flex items-start gap-2 mb-2 ml-6">
                      <span className="text-gray-500 select-none">7</span>
                      <span className="text-gray-400">{'}'}</span>
                    </div>
                    <div className="flex items-start gap-2 mb-4">
                      <span className="text-gray-500 select-none">8</span>
                      <span className="text-gray-400">);</span>
                    </div>
                  </div>

                  {/* Response */}
                  <div className="border-t border-gray-700 pt-4 mt-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 rounded border border-green-500/30">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-green-400 text-xs font-semibold">200 OK</span>
                      </div>
                      <span className="text-gray-500 text-xs">Response time: 247ms</span>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                      <div className="flex items-start gap-2 mb-1">
                        <span className="text-gray-400">{'{'}</span>
                      </div>
                      <div className="flex items-start gap-2 mb-1 ml-4">
                        <span className="text-blue-300">"status"</span>
                        <span className="text-gray-400">: </span>
                        <span className="text-green-400">"success"</span>
                        <span className="text-gray-400">,</span>
                      </div>
                      <div className="flex items-start gap-2 mb-1 ml-4">
                        <span className="text-blue-300">"data"</span>
                        <span className="text-gray-400">: {'{'}</span>
                      </div>
                      <div className="flex items-start gap-2 mb-1 ml-8">
                        <span className="text-blue-300">"total_shipments"</span>
                        <span className="text-gray-400">: </span>
                        <span className="text-orange-400">15847</span>
                        <span className="text-gray-400">,</span>
                      </div>
                      <div className="flex items-start gap-2 mb-1 ml-8">
                        <span className="text-blue-300">"page"</span>
                        <span className="text-gray-400">: </span>
                        <span className="text-orange-400">1</span>
                        <span className="text-gray-400">,</span>
                      </div>
                      <div className="flex items-start gap-2 mb-1 ml-8">
                        <span className="text-blue-300">"shipments"</span>
                        <span className="text-gray-400">: [...]</span>
                      </div>
                      <div className="flex items-start gap-2 mb-1 ml-4">
                        <span className="text-gray-400">{'}'}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-gray-400">{'}'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Bar */}
                <div className="flex items-center justify-between px-4 py-2 bg-gray-800/50 border-t border-gray-700 text-xs">
                  <div className="flex items-center gap-4 text-gray-400">
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Connected
                    </span>
                    <span>API v1.0</span>
                  </div>
                  <span className="text-blue-400 animate-pulse">● Live</span>
                </div>
              </div>

              {/* Floating Stats Cards */}
              <div className="absolute -right-4 top-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 shadow-2xl border border-blue-400 animate-pulse" style={{animationDuration: '3s'}}>
                <div className="text-white text-xs font-semibold mb-1">API Uptime</div>
                <div className="text-white text-2xl font-bold">99.9%</div>
              </div>

              <div className="absolute -left-4 bottom-20 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-4 shadow-2xl border border-indigo-400 animate-pulse" style={{animationDuration: '3s', animationDelay: '1s'}}>
                <div className="text-white text-xs font-semibold mb-1">Avg Response</div>
                <div className="text-white text-2xl font-bold">{"<250ms"}</div>
              </div>
            </div>

            {/* Right Side - Features Grid */}
            <div className="space-y-4">
              {/* Feature Card 1 */}
              <div className="group bg-white backdrop-blur-sm rounded-xl p-6 border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Lightning Fast Response</h3>
                    <p className="text-gray-600 text-sm">
                      Sub-250ms average response times globally. Optimized endpoints with intelligent caching for maximum performance.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature Card 2 */}
              <div className="group bg-white backdrop-blur-sm rounded-xl p-6 border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Enterprise Security</h3>
                    <p className="text-gray-600 text-sm">
                      Military-grade encryption with OAuth 2.0, API key authentication, and role-based access control.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature Card 3 */}
              <div className="group bg-white backdrop-blur-sm rounded-xl p-6 border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Multiple Format Support</h3>
                    <p className="text-gray-600 text-sm">
                      JSON, XML, CSV output formats. Advanced filtering, sorting, pagination, and field selection.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature Card 4 */}
              <div className="group bg-white backdrop-blur-sm rounded-xl p-6 border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Developer Experience</h3>
                    <p className="text-gray-600 text-sm">
                      Interactive docs, SDKs for 10+ languages, Postman collections, and 24/7 developer support.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Card */}
              <div className="relative bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-xl p-6 shadow-2xl overflow-hidden mt-6">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Ready to Build?</h3>
                    <p className="text-blue-100 text-sm">Start with 10,000 free API calls</p>
                  </div>
                  <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 whitespace-nowrap">
                    Get API Key →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AIOverview />

      <CTA />
      <Footer />
    </main>
  )
}
