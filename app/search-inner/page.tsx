import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SearchLiveData from '@/components/ui/search-live-data'
import ResultsTabs from '@/components/ResultsTabs'
import AIOverview from '@/components/AIOverview'
import SearchTradeData from '@/components/SearchTradeData'

export const metadata = {
  title: 'Search Inner Data - Philippines Import Export Intelligence',
  description: 'Deep dive search for Philippines import export shipments with advanced filtering and analytics.',
}

export default function SearchInner() {
  return (
    <main className="w-full">
      <Header />
      
      {/* Hero Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-9xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Global Oil Import Data for 3.15 Mn Shipments and $118.45 Bn Mn Value
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-6">
              Search comprehensive global Oil import data, covering 3.15 Mn shipments valued at $118.45 Bn million. Gain insights into price trends, shipment volumes, and Oil market value across countries worldwide.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Advanced Filters</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Detailed Analytics</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Custom Reports</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Content Section */}
      <SearchTradeData />
      
      {/* World Wide Data Section */}
      <section className="py-6 md:py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 text-left">
            World Wide Data for Mobile
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Date Start */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 shadow-md">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xs font-medium text-gray-600">Date Start</h3>
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-xl font-bold text-gray-900">Jan 2020</p>
            </div>
            
            {/* Date End */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 shadow-md">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xs font-medium text-gray-600">Date End</h3>
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-xl font-bold text-gray-900">Dec 2024</p>
            </div>
            
            {/* Total Shipments */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 shadow-md">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xs font-medium text-gray-600">Total Shipments</h3>
                <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <p className="text-xl font-bold text-gray-900">8.5M+</p>
              <p className="text-xs text-gray-500 mt-0.5">Shipments</p>
            </div>
            
            {/* Total Value USD */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 shadow-md">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xs font-medium text-gray-600">Total Value</h3>
                <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-xl font-bold text-gray-900">$245.8B</p>
              <p className="text-xs text-gray-500 mt-0.5">USD</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Results Section */}
      <section className="py-8 md:py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Column - Filters */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-lg shadow-lg p-6 sticky top-4 border border-blue-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filters
                </h3>
                
                {/* HS Code Accordion */}
                <details className="mb-4 border-b border-blue-200 pb-4">
                  <summary className="cursor-pointer font-semibold text-gray-800 hover:text-blue-600 flex items-center justify-between transition-colors">
                    <span>HS Code</span>
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="mt-3 space-y-2">
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">2710 - Petroleum oils</span>
                    </label>
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">8517 - Telephones</span>
                    </label>
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">8703 - Motor cars</span>
                    </label>
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">8471 - Computers</span>
                    </label>
                  </div>
                </details>

                {/* Origin Country Accordion */}
                <details className="mb-4 border-b border-blue-200 pb-4">
                  <summary className="cursor-pointer font-semibold text-gray-800 hover:text-blue-600 flex items-center justify-between transition-colors">
                    <span>Origin Country</span>
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="mt-3 space-y-2">
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">United States</span>
                    </label>
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">China</span>
                    </label>
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">Germany</span>
                    </label>
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">Japan</span>
                    </label>
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">South Korea</span>
                    </label>
                  </div>
                </details>

                {/* Importer Accordion */}
                <details className="mb-4 border-b border-blue-200 pb-4">
                  <summary className="cursor-pointer font-semibold text-gray-800 hover:text-blue-600 flex items-center justify-between transition-colors">
                    <span>Importer</span>
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="mt-3 space-y-2">
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">ABC Corporation</span>
                    </label>
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">XYZ Industries</span>
                    </label>
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">Global Trade Inc</span>
                    </label>
                    <label className="flex items-center text-sm hover:bg-blue-100 p-2 rounded cursor-pointer transition-colors">
                      <input type="checkbox" className="mr-2 rounded accent-blue-600" />
                      <span className="text-gray-700">Import Export Ltd</span>
                    </label>
                  </div>
                </details>

                {/* Mode of Transport Accordion - Locked */}
                <div className="mb-3 pb-4 bg-gray-100 rounded-lg p-4 border border-gray-300">
                  <div className="cursor-not-allowed font-semibold text-gray-500 flex items-center justify-between pointer-events-none">
                    <span className="flex items-center gap-2">
                      Mode of Transport
                      
                    </span>
                    <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-xs text-gray-600 mt-2 italic flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    Premium feature - Upgrade to unlock
                  </p>
                </div>

              
              </div>
            </div>

            {/* Right Column - Results */}
            <div className="lg:col-span-3">
              <div className="">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Search Results</h3>
                  <span className="text-sm text-gray-600">Showing 1-20 of 8,542 results</span>
                </div>

                <ResultsTabs />
              </div>
            </div>
          </div>
        </div>
      </section>
      <AIOverview />
      <Footer />
    </main>
  )
}
