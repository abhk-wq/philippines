import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ExportDashboard from '@/components/ui/export-dashboard'
import CTA from '@/components/CTA'
import ExportStatisticsCard from '@/components/ui/export-statistics-card'
import { Feature } from '@/components/ui/feature'
import AIOverview from '@/components/AIOverview'

export const metadata = {
  title: 'Philippines Export Data - Trade Intelligence',
  description: 'Access comprehensive Philippines export data with customs records, shipment details, and market intelligence.',
}

export default function ExportData() {
  return (
    <main className="w-full">
      <Header />
      {/* Hero */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Philippines Export Data</h1>
              <p className="text-lg md:text-xl text-blue-100 mb-6 max-w-2xl">
                Analyze customs records of shipments leaving Philippines: exporters, HS codes, product details, quantities, values, ports, and destination countries.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-green-400" /> 65M+ Export Records
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-green-400" /> Real-time Updates
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-green-400" /> 180+ Countries
                </span>
              </div>
            </div>
            <div className="hidden lg:block">
              <ExportDashboard />
            </div>
          </div>
        </div>
      </section>


      <section className="">
        <div className="max-w-7xl mx-auto">
          
          <ExportStatisticsCard />
        </div>
      </section>

     

      {/* Mexico Export Data Sample */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Philippines Export Data Sample</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Preview of actual export records showing shipment details, exporters, products, and customs information
            </p>
          </div>
          
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-blue-600">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Exporter</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Product Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">HS Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Destination</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Value (USD)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Port</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr className="hover:bg-blue-50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2024-12-10</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Automotriz Mexicana SA</td>
                  <td className="px-6 py-4 text-sm text-gray-900">Auto Parts - Engines</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">8407.34.00</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">USA</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">1,200 units</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">$285,000</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Nuevo Laredo</td>
                </tr>
                <tr className="hover:bg-blue-50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2024-12-09</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Electronica del Sur</td>
                  <td className="px-6 py-4 text-sm text-gray-900">Electronic Assemblies</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">8529.90.00</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Canada</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">8,500 pcs</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">$195,000</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Tijuana</td>
                </tr>
                <tr className="hover:bg-blue-50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2024-12-08</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Alimentos Procesados MX</td>
                  <td className="px-6 py-4 text-sm text-gray-900">Frozen Vegetables</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">0710.80.00</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Japan</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">25,000 kg</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">$62,500</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Manzanillo</td>
                </tr>
                <tr className="hover:bg-blue-50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2024-12-07</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Petroleos y Derivados</td>
                  <td className="px-6 py-4 text-sm text-gray-900">Petroleum Products</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">2710.19.00</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Spain</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">100,000 L</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">$420,000</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Veracruz</td>
                </tr>
                <tr className="hover:bg-blue-50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">2024-12-06</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Mineria del Norte</td>
                  <td className="px-6 py-4 text-sm text-gray-900">Silver Ore</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">2616.90.00</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">China</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">5,000 kg</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">$178,000</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">Lazaro Cardenas</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 mb-4">
              This is a sample of our comprehensive database with 65M+ export records
            </p>
            <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition">
              Download Sample Report
            </button>
          </div>
        </div>
      </section>

      {/* Mexico Export Partners */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'radial-gradient(circle, #3B82F6 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}></div>

        {/* Animated Blur Circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 font-semibold text-sm mb-6">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"></path>
              </svg>
              Trade Partners
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Philippines Export Partners
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Top countries importing from Philippines by export value and market share
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left Column - Table */}
            <div className="rounded-lg border-2 border-gray-200 bg-white shadow-lg overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">🏆 Rank</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">🌍 Country</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">💰 Export Value</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">📊 Market Share</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-yellow-400">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🥇</span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 text-white shadow-md">
                          1
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇺🇸</span>
                        <div>
                          <div className="text-sm font-bold text-gray-900">United States</div>
                          <div className="text-xs text-gray-500">Top Partner</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">$385.2B</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                          78.5%
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-16">
                          <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full" style={{width: '100%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-300">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🥈</span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-gray-300 to-gray-500 text-white shadow-md">
                          2
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇨🇦</span>
                        <div className="text-sm font-bold text-gray-900">Canada</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">$34.8B</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-indigo-500 to-indigo-600 text-white">
                          7.1%
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-16">
                          <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2 rounded-full" style={{width: '50%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-orange-300">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🥉</span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-orange-400 to-orange-600 text-white shadow-md">
                          3
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇨🇳</span>
                        <div className="text-sm font-bold text-gray-900">China</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">$14.7B</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                          3.0%
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-16">
                          <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full" style={{width: '30%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-blue-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gray-100 text-gray-700">
                        4
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇩🇪</span>
                        <div className="text-sm font-medium text-gray-900">Germany</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">$9.8B</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-pink-500 to-pink-600 text-white">
                          2.0%
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-16">
                          <div className="bg-gradient-to-r from-pink-500 to-pink-600 h-2 rounded-full" style={{width: '25%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-indigo-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gray-100 text-gray-700">
                        5
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇪🇸</span>
                        <div className="text-sm font-medium text-gray-900">Spain</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">$7.4B</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-rose-500 to-rose-600 text-white">
                          1.5%
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-16">
                          <div className="bg-gradient-to-r from-rose-500 to-rose-600 h-2 rounded-full" style={{width: '20%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-purple-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gray-100 text-gray-700">
                        6
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇯🇵</span>
                        <div className="text-sm font-medium text-gray-900">Japan</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">$6.4B</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-red-500 to-red-600 text-white">
                          1.3%
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-16">
                          <div className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full" style={{width: '18%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-pink-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gray-100 text-gray-700">
                        7
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇧🇷</span>
                        <div className="text-sm font-medium text-gray-900">Brazil</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">$4.9B</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                          1.0%
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-16">
                          <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full" style={{width: '15%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gray-100 text-gray-700">
                        8
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🌐</span>
                        <div className="text-sm font-medium text-gray-900">Others</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">$27.8B</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-gray-500 to-gray-600 text-white">
                          5.6%
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-16">
                          <div className="bg-gradient-to-r from-gray-500 to-gray-600 h-2 rounded-full" style={{width: '40%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Right Column - Graph */}
            <div className="bg-gray-50 rounded-lg border border-gray-200 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Market Share Distribution</h3>
              <div className="space-y-4">
                {/* United States */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">United States</span>
                    <span className="text-sm font-bold text-blue-600">78.5%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-blue-600 h-4 rounded-full transition-all duration-500" style={{width: '78.5%'}}></div>
                  </div>
                </div>

                {/* Canada */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Canada</span>
                    <span className="text-sm font-bold text-blue-600">7.1%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-blue-600 h-4 rounded-full transition-all duration-500" style={{width: '7.1%'}}></div>
                  </div>
                </div>

                {/* China */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">China</span>
                    <span className="text-sm font-bold text-blue-600">3.0%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-indigo-600 h-4 rounded-full transition-all duration-500" style={{width: '3.0%'}}></div>
                  </div>
                </div>

                {/* Germany */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Germany</span>
                    <span className="text-sm font-bold text-blue-600">2.0%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-purple-600 h-4 rounded-full transition-all duration-500" style={{width: '2.0%'}}></div>
                  </div>
                </div>

                {/* Spain */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Spain</span>
                    <span className="text-sm font-bold text-blue-600">1.5%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-pink-600 h-4 rounded-full transition-all duration-500" style={{width: '1.5%'}}></div>
                  </div>
                </div>

                {/* Japan */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Japan</span>
                    <span className="text-sm font-bold text-blue-600">1.3%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-red-600 h-4 rounded-full transition-all duration-500" style={{width: '1.3%'}}></div>
                  </div>
                </div>

                {/* Brazil */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Brazil</span>
                    <span className="text-sm font-bold text-blue-600">1.0%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-orange-600 h-4 rounded-full transition-all duration-500" style={{width: '1.0%'}}></div>
                  </div>
                </div>

                {/* Others */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Others</span>
                    <span className="text-sm font-bold text-blue-600">5.6%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-gray-600 h-4 rounded-full transition-all duration-500" style={{width: '5.6%'}}></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-300">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-900">Total Export Value</span>
                  <span className="text-lg font-bold text-blue-600">$491.0B</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Export Commodities for Mexico */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Main Export Commodities for Philippines</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Top exported products by HS chapter with total value and market insights
            </p>
          </div>

          <div className="rounded-lg border-2 border-gray-200 bg-white shadow-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">🏷️ Chapter</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">📦 Product Description</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">💰 Value</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">📊 Market Scale</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-yellow-400">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 text-white shadow-md">
                        87
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-gray-900">Vehicles and Auto Parts</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <span>🏆 Top Category</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md">
                      $142.8B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-3 rounded-full shadow-sm" style={{width: '100%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">100%</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-300">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-gray-300 to-gray-500 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-gray-300 to-gray-500 text-white shadow-md">
                        85
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-gray-900">Electrical Machinery and Equipment</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <span>🥈 2nd Largest</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md">
                      $118.5B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-gray-300 to-gray-500 h-3 rounded-full shadow-sm" style={{width: '83%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">83.0%</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-orange-300">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-orange-400 to-orange-600 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-orange-400 to-orange-600 text-white shadow-md">
                        84
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-gray-900">Machinery and Mechanical Appliances</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <span>🥉 3rd Largest</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md">
                      $76.3B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-orange-400 to-orange-600 h-3 rounded-full shadow-sm" style={{width: '53.4%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">53.4%</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-blue-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-blue-400 to-blue-600 text-white">
                        27
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Mineral Fuels and Petroleum Products</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                      $38.2B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full" style={{width: '26.7%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">26.7%</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-indigo-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-indigo-400 to-indigo-600 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-indigo-400 to-indigo-600 text-white">
                        90
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Optical, Photographic, Medical Instruments</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                      $24.7B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-indigo-400 to-indigo-600 h-3 rounded-full" style={{width: '17.3%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">17.3%</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-purple-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-purple-400 to-purple-600 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-purple-400 to-purple-600 text-white">
                        39
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Plastics and Articles Thereof</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                      $18.4B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-3 rounded-full" style={{width: '12.9%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">12.9%</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-pink-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-pink-400 to-pink-600 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-pink-400 to-pink-600 text-white">
                        22
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Beverages, Spirits and Vinegar</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                      $15.8B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-pink-400 to-pink-600 h-3 rounded-full" style={{width: '11.1%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">11.1%</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-rose-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-rose-400 to-rose-600 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-rose-400 to-rose-600 text-white">
                        71
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Precious Metals and Stones</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                      $14.2B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-rose-400 to-rose-600 h-3 rounded-full" style={{width: '9.9%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">9.9%</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-green-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-green-400 to-green-600 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-green-400 to-green-600 text-white">
                        07
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Edible Vegetables and Roots</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                      $12.5B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full" style={{width: '8.8%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">8.8%</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-lime-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-lime-400 to-lime-600 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-lime-400 to-lime-600 text-white">
                        08
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Edible Fruits and Nuts</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                      $11.9B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-lime-400 to-lime-600 h-3 rounded-full" style={{width: '8.3%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">8.3%</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-cyan-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-cyan-400 to-cyan-600 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-cyan-400 to-cyan-600 text-white">
                        73
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Articles of Iron or Steel</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                      $9.7B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-cyan-400 to-cyan-600 h-3 rounded-full" style={{width: '6.8%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">6.8%</span>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-amber-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full"></div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r from-amber-400 to-amber-600 text-white">
                        94
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Furniture and Bedding</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                      $8.3B
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-[120px]">
                        <div className="bg-gradient-to-r from-amber-400 to-amber-600 h-3 rounded-full" style={{width: '5.8%'}}></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-12">5.8%</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Data based on latest annual export statistics from Philippine customs authorities
            </p>
          </div>
        </div>
      </section>

      

      {/* Key fields */}
      

      {/* Key fields */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'radial-gradient(circle, #3B82F6 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}></div>

        {/* Animated Blur Circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 font-semibold text-sm mb-6">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"></path>
              </svg>
              Complete Data Package
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
              What's Included
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 - Exporter Information */}
            <div className="group relative p-8 rounded-2xl bg-white/90 backdrop-blur-sm border-2 border-blue-100 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-blue-400/10 to-indigo-400/10 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-4xl shadow-xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                📤
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                Exporter Information
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Verified details of exporters, their location, and historical trade activity.
              </p>
              
              {/* Sparkle Effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-indigo-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{animationDelay: '0.2s'}}></div>
            </div>

            {/* Card 2 - Buyer Details */}
            <div className="group relative p-8 rounded-2xl bg-white/90 backdrop-blur-sm border-2 border-indigo-100 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-indigo-400/10 to-purple-400/10 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-4xl shadow-xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                🛒
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                Buyer Details
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Information about overseas buyers and their import patterns.
              </p>
              
              {/* Sparkle Effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-indigo-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{animationDelay: '0.2s'}}></div>
            </div>

            {/* Card 3 - Trade Volume */}
            <div className="group relative p-8 rounded-2xl bg-white/90 backdrop-blur-sm border-2 border-purple-100 hover:border-purple-300 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-400/10 to-blue-400/10 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-purple-400/10 to-blue-400/10 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 text-white text-4xl shadow-xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                📊
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                Trade Volume
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Shipment quantities, weights, and market volume trends.
              </p>
              
              {/* Sparkle Effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{animationDelay: '0.2s'}}></div>
            </div>

            {/* Card 4 - Destination Countries */}
            <div className="group relative p-8 rounded-2xl bg-white/90 backdrop-blur-sm border-2 border-blue-100 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-blue-400/10 to-indigo-400/10 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-4xl shadow-xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                🌐
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                Destination Countries
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Complete data on destination countries and overseas importers.
              </p>
              
              {/* Sparkle Effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-indigo-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{animationDelay: '0.2s'}}></div>
            </div>

            {/* Card 5 - Pricing Information */}
            <div className="group relative p-8 rounded-2xl bg-white/90 backdrop-blur-sm border-2 border-indigo-100 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-indigo-400/10 to-purple-400/10 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-4xl shadow-xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                💳
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                Pricing Information
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Unit prices, total values, and price trend analysis.
              </p>
              
              {/* Sparkle Effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-indigo-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{animationDelay: '0.2s'}}></div>
            </div>

            {/* Card 6 - Custom Classification */}
            <div className="group relative p-8 rounded-2xl bg-white/90 backdrop-blur-sm border-2 border-purple-100 hover:border-purple-300 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-400/10 to-blue-400/10 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-purple-400/10 to-blue-400/10 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 text-white text-4xl shadow-xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                📋
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                Custom Classification
              </h3>
              <p className="text-gray-600 leading-relaxed">
                HS codes and product descriptions for easy categorization.
              </p>
              
              {/* Sparkle Effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping" style={{animationDelay: '0.2s'}}></div>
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
