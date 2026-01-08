import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SearchLiveData from '@/components/ui/search-live-data'
import ImportDashboard from '@/components/ui/import-dashboard'
import CTA from '@/components/CTA'
import StatisticCard15 from '@/components/ui/statistics-card-15'
import { Feature } from '@/components/ui/feature'
import AIOverview from '@/components/AIOverview'

export const metadata = {
  title: 'Philippines Import Data - Trade Intelligence',
  description: 'Access comprehensive Philippines import data with customs records, shipment details, and market intelligence.',
}

export default function ImportData() {
  return (
    <main className="w-full">
      <Header />
      {/* Hero */}
      <section className="py-12 md:py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Philippines Import Data</h1>
              <p className="text-lg md:text-xl text-blue-100 mb-6 max-w-2xl">
                Analyze customs records of shipments entering Philippines: importers, HS codes, product details, quantities, values, ports, and origin countries.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-green-400" /> 70M+ Shipment Records
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-green-400" /> Daily Updates
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-green-400" /> 190+ Countries
                </span>
              </div>
            </div>
            <div className="hidden lg:block">
              <ImportDashboard />
            </div>
          </div>
        </div>
      </section>


      <section className="">
        <div className="max-w-7xl mx-auto">
          
          <StatisticCard15 />
        </div>
      </section>

      

      {/* Mexico Sample Data */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Philippines Import Data Sample</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Preview of actual import records showing shipment details, importers, products, and customs information
            </p>
          </div>
          
          <div className="overflow-x-auto rounded-lg border-2 border-gray-200 bg-white shadow-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">📅 Date</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">🏢 Importer</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">📦 Product Description</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">🏷️ HS Code</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">🌍 Origin</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">📊 Quantity</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">💰 Value (USD)</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">⚓ Port</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-blue-500">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-sm font-medium text-gray-900">2024-12-10</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Comercial Mexicana SA</div>
                    <div className="text-xs text-gray-500">Electronics Sector</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-blue-600 rounded"></div>
                      <span className="text-sm text-gray-900">Electronic Components</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border border-gray-300">
                      8542.31.00
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🇨🇳</span>
                      <span className="text-sm font-medium text-gray-700">China</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-sm font-medium">
                      5,000 pcs
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-green-600 font-bold">💵</span>
                      <span className="text-sm font-bold text-green-700">$125,000</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-sm text-gray-700">
                      <span className="text-blue-500">📍</span>
                      Veracruz
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-indigo-500">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-sm font-medium text-gray-900">2024-12-09</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Industrias del Norte</div>
                    <div className="text-xs text-gray-500">Automotive Sector</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-8 bg-gradient-to-b from-indigo-400 to-indigo-600 rounded"></div>
                      <span className="text-sm text-gray-900">Auto Parts - Brake Systems</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border border-gray-300">
                      8708.30.50
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🇺🇸</span>
                      <span className="text-sm font-medium text-gray-700">USA</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-sm font-medium">
                      2,500 units
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-green-600 font-bold">💵</span>
                      <span className="text-sm font-bold text-green-700">$87,500</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-sm text-gray-700">
                      <span className="text-blue-500">📍</span>
                      Nuevo Laredo
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-purple-500">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-sm font-medium text-gray-900">2024-12-08</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Textiles Monterrey</div>
                    <div className="text-xs text-gray-500">Textile Sector</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-8 bg-gradient-to-b from-purple-400 to-purple-600 rounded"></div>
                      <span className="text-sm text-gray-900">Cotton Fabric Rolls</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border border-gray-300">
                      5208.32.00
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🇮🇳</span>
                      <span className="text-sm font-medium text-gray-700">India</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-sm font-medium">
                      10,000 kg
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-green-600 font-bold">💵</span>
                      <span className="text-sm font-bold text-green-700">$45,000</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-sm text-gray-700">
                      <span className="text-blue-500">📍</span>
                      Manzanillo
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-pink-500">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-sm font-medium text-gray-900">2024-12-07</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Farmaceutica Azteca</div>
                    <div className="text-xs text-gray-500">Pharmaceutical Sector</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-8 bg-gradient-to-b from-pink-400 to-pink-600 rounded"></div>
                      <span className="text-sm text-gray-900">Pharmaceutical Tablets</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border border-gray-300">
                      3004.90.00
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🇩🇪</span>
                      <span className="text-sm font-medium text-gray-700">Germany</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-sm font-medium">
                      50,000 units
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-green-600 font-bold">💵</span>
                      <span className="text-sm font-bold text-green-700">$230,000</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-sm text-gray-700">
                      <span className="text-blue-500">📍</span>
                      Mexico City
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-rose-500">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-sm font-medium text-gray-900">2024-12-06</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">Maquinaria Industrial</div>
                    <div className="text-xs text-gray-500">Industrial Sector</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-8 bg-gradient-to-b from-rose-400 to-rose-600 rounded"></div>
                      <span className="text-sm text-gray-900">Industrial Machinery Parts</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border border-gray-300">
                      8479.89.99
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🇯🇵</span>
                      <span className="text-sm font-medium text-gray-700">Japan</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-sm font-medium">
                      1,200 pcs
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-green-600 font-bold">💵</span>
                      <span className="text-sm font-bold text-green-700">$156,000</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-sm text-gray-700">
                      <span className="text-blue-500">📍</span>
                      Lazaro Cardenas
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 mb-4">
              This is a sample of our comprehensive database with 70M+ shipment records
            </p>
            <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition">
              Download Sample Report
            </button>
          </div>
        </div>
      </section>

      {/* Mexico Import Partners */}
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
              Philippines Import Partners
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Top countries exporting to Philippines by import value and market share
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left Column - Table */}
            <div className="rounded-lg border-2 border-gray-200 bg-white shadow-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">🏆 Rank</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">🌍 Country</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">💰 Trade Value</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">📊 Share</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-yellow-400">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-white font-bold text-xs shadow-md">
                          1
                        </span>
                        <span className="text-lg">🥇</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇺🇸</span>
                        <div>
                          <div className="text-sm font-bold text-gray-900">United States</div>
                          <span className="text-xs text-gray-500">Top Partner</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                        <span className="text-green-600 font-bold">💵</span>
                        <span className="text-sm font-bold text-green-700">$245.8B</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-100 to-blue-200 border border-blue-300">
                        <span className="text-sm font-bold text-blue-900">42.5%</span>
                        <div className="w-12 bg-blue-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{width: '100%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-300">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 text-white font-bold text-xs shadow-md">
                          2
                        </span>
                        <span className="text-lg">🥈</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇨🇳</span>
                        <div className="text-sm font-semibold text-gray-900">China</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                        <span className="text-green-600 font-bold">💵</span>
                        <span className="text-sm font-bold text-green-700">$98.3B</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-100 to-emerald-200 border border-emerald-300">
                        <span className="text-sm font-bold text-emerald-900">17.0%</span>
                        <div className="w-12 bg-emerald-200 rounded-full h-2">
                          <div className="bg-emerald-600 h-2 rounded-full" style={{width: '40%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-orange-300">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-white font-bold text-xs shadow-md">
                          3
                        </span>
                        <span className="text-lg">🥉</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇯🇵</span>
                        <div className="text-sm font-semibold text-gray-900">Japan</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                        <span className="text-green-600 font-bold">💵</span>
                        <span className="text-sm font-bold text-green-700">$52.4B</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-indigo-100 to-indigo-200 border border-indigo-300">
                        <span className="text-sm font-bold text-indigo-900">9.1%</span>
                        <div className="w-12 bg-indigo-200 rounded-full h-2">
                          <div className="bg-indigo-600 h-2 rounded-full" style={{width: '21%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 text-gray-700 font-bold text-xs">
                        4
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇩🇪</span>
                        <div className="text-sm font-semibold text-gray-900">Germany</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                        <span className="text-green-600 font-bold">💵</span>
                        <span className="text-sm font-bold text-green-700">$41.2B</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-100 to-purple-200 border border-purple-300">
                        <span className="text-sm font-bold text-purple-900">7.1%</span>
                        <div className="w-12 bg-purple-200 rounded-full h-2">
                          <div className="bg-purple-600 h-2 rounded-full" style={{width: '17%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 text-gray-700 font-bold text-xs">
                        5
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇰🇷</span>
                        <div className="text-sm font-semibold text-gray-900">South Korea</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                        <span className="text-green-600 font-bold">💵</span>
                        <span className="text-sm font-bold text-green-700">$35.7B</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-pink-100 to-pink-200 border border-pink-300">
                        <span className="text-sm font-bold text-pink-900">6.2%</span>
                        <div className="w-12 bg-pink-200 rounded-full h-2">
                          <div className="bg-pink-600 h-2 rounded-full" style={{width: '15%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 text-gray-700 font-bold text-xs">
                        6
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇨🇦</span>
                        <div className="text-sm font-semibold text-gray-900">Canada</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                        <span className="text-green-600 font-bold">💵</span>
                        <span className="text-sm font-bold text-green-700">$28.9B</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-red-100 to-red-200 border border-red-300">
                        <span className="text-sm font-bold text-red-900">5.0%</span>
                        <div className="w-12 bg-red-200 rounded-full h-2">
                          <div className="bg-red-600 h-2 rounded-full" style={{width: '12%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 text-gray-700 font-bold text-xs">
                        7
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🇹🇼</span>
                        <div className="text-sm font-semibold text-gray-900">Taiwan</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                        <span className="text-green-600 font-bold">💵</span>
                        <span className="text-sm font-bold text-green-700">$23.1B</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-orange-100 to-orange-200 border border-orange-300">
                        <span className="text-sm font-bold text-orange-900">4.0%</span>
                        <div className="w-12 bg-orange-200 rounded-full h-2">
                          <div className="bg-orange-600 h-2 rounded-full" style={{width: '9%'}}></div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 text-gray-700 font-bold text-xs">
                        8
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🌐</span>
                        <div className="text-sm font-semibold text-gray-900">Others</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                        <span className="text-green-600 font-bold">💵</span>
                        <span className="text-sm font-bold text-green-700">$52.6B</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 border border-gray-300">
                        <span className="text-sm font-bold text-gray-900">9.1%</span>
                        <div className="w-12 bg-gray-200 rounded-full h-2">
                          <div className="bg-gray-600 h-2 rounded-full" style={{width: '21%'}}></div>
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
                    <span className="text-sm font-bold text-blue-600">42.5%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-blue-600 h-4 rounded-full transition-all duration-500" style={{width: '42.5%'}}></div>
                  </div>
                </div>

                {/* China */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">China</span>
                    <span className="text-sm font-bold text-blue-600">17.0%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-emerald-600 h-4 rounded-full transition-all duration-500" style={{width: '17.0%'}}></div>
                  </div>
                </div>

                {/* Japan */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Japan</span>
                    <span className="text-sm font-bold text-blue-600">9.1%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-indigo-600 h-4 rounded-full transition-all duration-500" style={{width: '9.1%'}}></div>
                  </div>
                </div>

                {/* Germany */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Germany</span>
                    <span className="text-sm font-bold text-blue-600">7.1%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-purple-600 h-4 rounded-full transition-all duration-500" style={{width: '7.1%'}}></div>
                  </div>
                </div>

                {/* South Korea */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">South Korea</span>
                    <span className="text-sm font-bold text-blue-600">6.2%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-pink-600 h-4 rounded-full transition-all duration-500" style={{width: '6.2%'}}></div>
                  </div>
                </div>

                {/* Canada */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Canada</span>
                    <span className="text-sm font-bold text-blue-600">5.0%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-red-600 h-4 rounded-full transition-all duration-500" style={{width: '5.0%'}}></div>
                  </div>
                </div>

                {/* Taiwan */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Taiwan</span>
                    <span className="text-sm font-bold text-blue-600">4.0%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-orange-600 h-4 rounded-full transition-all duration-500" style={{width: '4.0%'}}></div>
                  </div>
                </div>

                {/* Others */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Others</span>
                    <span className="text-sm font-bold text-blue-600">9.1%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div className="bg-gray-600 h-4 rounded-full transition-all duration-500" style={{width: '9.1%'}}></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-300">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-900">Total Import Value</span>
                  <span className="text-lg font-bold text-blue-600">$578.0B</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Import Commodities for Mexico */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Main Import Commodities for Philippines</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Top imported products by HS chapter with total value and market insights
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border-2 border-gray-200 bg-white shadow-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">🏷️ HS Chapter</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">📦 Product Description</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">💰 Import Value</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider">📊 Market Scale</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-yellow-400 relative">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-100 to-blue-200 border border-blue-300">
                      <span className="text-xs font-bold text-blue-800">CH</span>
                      <span className="text-sm font-bold text-blue-900">85</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"></div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Electrical Machinery and Equipment</div>
                        <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-300">
                          🏆 Top Category
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$125.4B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-500" style={{width: '100%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-300">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-indigo-100 to-indigo-200 border border-indigo-300">
                      <span className="text-xs font-bold text-indigo-800">CH</span>
                      <span className="text-sm font-bold text-indigo-900">87</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-indigo-400 to-indigo-600 rounded-full"></div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Vehicles and Auto Parts</div>
                        <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                          🥈 2nd Largest
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$98.7B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-500" style={{width: '78.7%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-orange-300">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-100 to-purple-200 border border-purple-300">
                      <span className="text-xs font-bold text-purple-800">CH</span>
                      <span className="text-sm font-bold text-purple-900">84</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-purple-400 to-purple-600 rounded-full"></div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">Machinery and Mechanical Appliances</div>
                        <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                          🥉 3rd Largest
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$87.2B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-purple-500 to-pink-600 h-3 rounded-full transition-all duration-500" style={{width: '69.5%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-pink-100 to-pink-200 border border-pink-300">
                      <span className="text-xs font-bold text-pink-800">CH</span>
                      <span className="text-sm font-bold text-pink-900">27</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-pink-400 to-pink-600 rounded-full"></div>
                      <div className="text-sm font-semibold text-gray-900">Mineral Fuels, Oils and Petroleum Products</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$45.8B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-pink-500 to-rose-600 h-3 rounded-full transition-all duration-500" style={{width: '36.5%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-100 to-rose-200 border border-rose-300">
                      <span className="text-xs font-bold text-rose-800">CH</span>
                      <span className="text-sm font-bold text-rose-900">39</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-rose-400 to-rose-600 rounded-full"></div>
                      <div className="text-sm font-semibold text-gray-900">Plastics and Articles Thereof</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$32.5B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-rose-500 to-red-600 h-3 rounded-full transition-all duration-500" style={{width: '25.9%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-orange-100 to-orange-200 border border-orange-300">
                      <span className="text-xs font-bold text-orange-800">CH</span>
                      <span className="text-sm font-bold text-orange-900">90</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-orange-400 to-orange-600 rounded-full"></div>
                      <div className="text-sm font-semibold text-gray-900">Optical, Photographic, Medical Instruments</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$28.9B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-orange-500 to-amber-600 h-3 rounded-full transition-all duration-500" style={{width: '23.0%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 border border-gray-300">
                      <span className="text-xs font-bold text-gray-800">CH</span>
                      <span className="text-sm font-bold text-gray-900">72</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-gray-400 to-gray-600 rounded-full"></div>
                      <div className="text-sm font-semibold text-gray-900">Iron and Steel</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$24.3B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-gray-500 to-slate-600 h-3 rounded-full transition-all duration-500" style={{width: '19.4%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-100 to-emerald-200 border border-emerald-300">
                      <span className="text-xs font-bold text-emerald-800">CH</span>
                      <span className="text-sm font-bold text-emerald-900">29</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-emerald-400 to-emerald-600 rounded-full"></div>
                      <div className="text-sm font-semibold text-gray-900">Organic Chemicals</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$21.7B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-emerald-500 to-green-600 h-3 rounded-full transition-all duration-500" style={{width: '17.3%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-100 to-cyan-200 border border-cyan-300">
                      <span className="text-xs font-bold text-cyan-800">CH</span>
                      <span className="text-sm font-bold text-cyan-900">30</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-cyan-400 to-cyan-600 rounded-full"></div>
                      <div className="text-sm font-semibold text-gray-900">Pharmaceutical Products</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$18.6B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 h-3 rounded-full transition-all duration-500" style={{width: '14.8%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-slate-100 to-slate-200 border border-slate-300">
                      <span className="text-xs font-bold text-slate-800">CH</span>
                      <span className="text-sm font-bold text-slate-900">73</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-slate-400 to-slate-600 rounded-full"></div>
                      <div className="text-sm font-semibold text-gray-900">Articles of Iron or Steel</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$16.4B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-slate-500 to-zinc-600 h-3 rounded-full transition-all duration-500" style={{width: '13.1%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-teal-100 to-teal-200 border border-teal-300">
                      <span className="text-xs font-bold text-teal-800">CH</span>
                      <span className="text-sm font-bold text-teal-900">38</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-teal-400 to-teal-600 rounded-full"></div>
                      <div className="text-sm font-semibold text-gray-900">Miscellaneous Chemical Products</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$14.2B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-teal-500 to-cyan-600 h-3 rounded-full transition-all duration-500" style={{width: '11.3%'}}></div>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border-l-4 border-gray-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-100 to-amber-200 border border-amber-300">
                      <span className="text-xs font-bold text-amber-800">CH</span>
                      <span className="text-sm font-bold text-amber-900">10</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-12 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full"></div>
                      <div className="text-sm font-semibold text-gray-900">Cereals (Corn, Wheat, Rice)</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200">
                      <span className="text-lg">💵</span>
                      <span className="text-sm font-bold text-green-700">$12.8B</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-amber-500 to-yellow-600 h-3 rounded-full transition-all duration-500" style={{width: '10.2%'}}></div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Data based on latest annual import statistics from Philippine customs authorities
            </p>
          </div>
        </div>
      </section>

      

      {/* Key fields */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          {/* Dotted Pattern */}
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'radial-gradient(circle, #3B82F6 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}></div>
          
          {/* Blur Circles */}
          <div className="absolute top-20 -left-20 w-[500px] h-[500px] bg-blue-200 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-20 -right-20 w-[500px] h-[500px] bg-indigo-200 rounded-full filter blur-3xl opacity-30 animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-100 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 text-blue-700 px-6 py-3 rounded-full text-sm font-semibold mb-6">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"/>
              </svg>
              Complete Data Package
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                What's Included
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Everything you need for comprehensive trade intelligence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-blue-100 rounded-3xl p-8 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <span className="text-3xl">📦</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-indigo-600 transition-all">
                  Shipment Details
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Complete information about each shipment including date, quantity, and weight.
                </p>
              </div>
              
              <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </div>

            <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-indigo-100 rounded-3xl p-8 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500 to-indigo-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <span className="text-3xl">🏢</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-indigo-600 group-hover:to-purple-600 transition-all">
                  Importer Information
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Verified details of importers, their location, and contact information.
                </p>
              </div>
              
              <div className="absolute top-4 right-4 w-2 h-2 bg-indigo-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </div>

            <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-purple-100 rounded-3xl p-8 hover:border-purple-300 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500 to-purple-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <span className="text-3xl">💰</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-600 group-hover:to-blue-600 transition-all">
                  Pricing Data
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Unit prices, total values, and pricing trends across similar products.
                </p>
              </div>
              
              <div className="absolute top-4 right-4 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </div>

            <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-blue-100 rounded-3xl p-8 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-600 to-indigo-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <span className="text-3xl">🌍</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-indigo-600 transition-all">
                  Origin Countries
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Country of origin and overseas exporter information for each shipment.
                </p>
              </div>
              
              <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </div>

            <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-indigo-100 rounded-3xl p-8 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-600 to-purple-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <span className="text-3xl">🏭</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-indigo-600 group-hover:to-purple-600 transition-all">
                  Product Classification
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  HS codes, product descriptions, and commodity classifications.
                </p>
              </div>
              
              <div className="absolute top-4 right-4 w-2 h-2 bg-indigo-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </div>

            <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-purple-100 rounded-3xl p-8 hover:border-purple-300 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-600 to-blue-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <span className="text-3xl">⚓</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-600 group-hover:to-blue-600 transition-all">
                  Port Information
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Port of discharge and logistics route details for each shipment.
                </p>
              </div>
              
              <div className="absolute top-4 right-4 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose */}
       
       <AIOverview />

    <CTA />
 
      <Footer />
    </main>
  )
}
