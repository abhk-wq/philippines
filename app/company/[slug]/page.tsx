'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Download, TrendingUp, TrendingDown, Building2, Ship, Globe, Package, Users, FileText } from 'lucide-react'
import { useState } from 'react'

export default function CompanyProfile() {
  const [tradeType, setTradeType] = useState<'import' | 'export'>('import')

  // Sample data - in a real app, this would come from API/database
  const companyData = {
    name: 'A & C Soluciones SA',
    country: 'Mexico',
    period: '01/2018 – 07/2025',
    description: 'Leading import-export company specializing in industrial equipment and consumer goods',
    annualTurnover: {
      import: 51.51,
      export: 12.34
    },
    annualShipments: {
      import: 2.59,
      export: 0.87
    }
  }

  const monthlyData = [
    { month: 'Jan 2025', value: 4.2 },
    { month: 'Feb 2025', value: 3.8 },
    { month: 'Mar 2025', value: 5.1 },
    { month: 'Apr 2025', value: 4.5 },
    { month: 'May 2025', value: 5.8 },
    { month: 'Jun 2025', value: 6.2 },
    { month: 'Jul 2025', value: 5.5 },
  ]

  const countryData = [
    { country: 'China', percentage: 35.9, value: 18.5 },
    { country: 'Japan', percentage: 23.9, value: 12.3 },
    { country: 'South Korea', percentage: 16.9, value: 8.7 },
    { country: 'Thailand', percentage: 10.1, value: 5.2 },
    { country: 'Singapore', percentage: 7.6, value: 3.9 },
    { country: 'Others', percentage: 5.6, value: 2.9 },
  ]

  const commodityData = [
    { hsCode: '847330', description: 'Parts and accessories for office machines', value: 12.5, percentage: 24.3 },
    { hsCode: '852872', description: 'Reception apparatus for television', value: 9.8, percentage: 19.0 },
    { hsCode: '940360', description: 'Wooden furniture for offices', value: 7.2, percentage: 14.0 },
    { hsCode: '392690', description: 'Articles of plastics', value: 6.1, percentage: 11.8 },
    { hsCode: '730890', description: 'Structures of iron or steel', value: 5.3, percentage: 10.3 },
  ]

  const topBuyers = [
    { name: 'Tech Solutions Ltd', value: 8.5, shipments: 145 },
    { name: 'Electronics Inc', value: 6.2, shipments: 98 },
    { name: 'Office Depot', value: 4.8, shipments: 76 },
    { name: 'Plastic World', value: 3.9, shipments: 62 },
  ]

  const competitors = [
    { name: 'Global Trading Co', turnover: 62.5, market: 'Mexico' },
    { name: 'Asia Import Export', turnover: 48.3, market: 'Mexico' },
    { name: 'Pacific Solutions', turnover: 39.7, market: 'Mexico' },
  ]

  const recentShipments = [
    { date: '2025-07-15', hsCode: '847330', description: 'Parts and accessories for office machines', port: 'Ho Chi Minh', quantity: '2,500 KG', value: '$45,000', buyer: 'Tech Solutions Ltd', origin: 'China' },
    { date: '2025-07-10', hsCode: '852872', description: 'Reception apparatus for television', port: 'Hai Phong', quantity: '1,200 Units', value: '$98,000', buyer: 'Electronics Inc', origin: 'South Korea' },
    { date: '2025-07-05', hsCode: '940360', description: 'Wooden furniture for offices', port: 'Da Nang', quantity: '850 Sets', value: '$125,000', buyer: 'Office Depot', origin: 'Japan' },
    { date: '2025-06-28', hsCode: '392690', description: 'Articles of plastics', port: 'Ho Chi Minh', quantity: '5,000 KG', value: '$32,000', buyer: 'Plastic World', origin: 'Thailand' },
    { date: '2025-06-20', hsCode: '730890', description: 'Structures of iron or steel', port: 'Hai Phong', quantity: '15 Tons', value: '$67,000', buyer: 'Steel Masters', origin: 'Singapore' },
  ]

  const maxMonthlyValue = Math.max(...monthlyData.map(d => d.value))

  return (
    <main className="w-full">
      <Header />
      
      {/* Breadcrumb */}
      <section className="bg-gray-50 py-4 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <a href="/" className="hover:text-blue-600">Home</a>
            <span>&gt;</span>
            <a href="/explore-data" className="hover:text-blue-600">Companies</a>
            <span>&gt;</span>
            <span className="text-gray-900 font-medium">{companyData.name}</span>
          </div>
        </div>
      </section>

      {/* Company Header */}
      <section className="py-12 md:py-16 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{companyData.name}</h1>
              <div className="flex items-center gap-4 text-gray-600">
                <span className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  {companyData.period}
                </span>
                <span className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  {companyData.country}
                </span>
              </div>
              <p className="mt-3 text-gray-700 max-w-2xl">{companyData.description}</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {/* Annual Turnover */}
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200 shadow-sm hover:shadow-md transition">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Annual Turnover</h3>
              <p className="text-sm text-gray-600 mb-6">Import / Export (in Millions)</p>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <TrendingDown className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Import</div>
                      <div className="text-2xl font-bold text-gray-900">${companyData.annualTurnover.import}M</div>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View shipments →</button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Export</div>
                      <div className="text-2xl font-bold text-gray-900">${companyData.annualTurnover.export}M</div>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View shipments →</button>
                </div>
              </div>
            </div>

            {/* Annual Shipments */}
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200 shadow-sm hover:shadow-md transition">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Annual Shipment</h3>
              <p className="text-sm text-gray-600 mb-6">Import / Export (in Thousands)</p>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                      <Ship className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Import</div>
                      <div className="text-2xl font-bold text-gray-900">{companyData.annualShipments.import}K</div>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View details →</button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                      <Ship className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Export</div>
                      <div className="text-2xl font-bold text-gray-900">{companyData.annualShipments.export}K</div>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View details →</button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Navigation Toggle */}
          <div className="mt-8 bg-white rounded-xl border-2 border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Navigation</h3>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Trade Flow Type</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setTradeType('import')}
                  className={`px-6 py-2 rounded-lg font-medium transition ${
                    tradeType === 'import' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Import
                </button>
                <button
                  onClick={() => setTradeType('export')}
                  className={`px-6 py-2 rounded-lg font-medium transition ${
                    tradeType === 'export' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Export
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-12 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Find Your Next Business Prospect</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Discover potential trading partners, analyze market trends, and unlock new business opportunities with comprehensive trade data.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
              Explore Buyers →
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              {companyData.name} - Recent Shipments - {tradeType === 'import' ? 'Import' : 'Export'}
            </h2>
          </div>

          {/* Monthly Imports Chart */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Total {tradeType === 'import' ? 'Imports' : 'Exports'} by Month</h3>
            <div className="space-y-4">
              {monthlyData.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{item.month}</span>
                    <span className="text-sm font-bold text-gray-900">${item.value}M</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-blue-600 h-3 rounded-full transition-all"
                      style={{ width: `${(item.value / maxMonthlyValue) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Country Distribution */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {companyData.name} - {tradeType === 'import' ? 'Imports' : 'Exports'} by Country
            </h3>
            <p className="text-gray-600 mb-6">
              Analyze {tradeType} distribution across different countries and regions. This data shows which countries are the primary sources for {companyData.name}'s {tradeType}s.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {countryData.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">{item.country}</h4>
                    <span className="text-2xl font-bold text-blue-600">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <div className="text-sm text-gray-600">${item.value}M</div>
                </div>
              ))}
            </div>
          </div>

          {/* Commodity Data */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              {companyData.name} - {tradeType === 'import' ? 'Imports' : 'Exports'} by Commodity
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">HS Code</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">Value</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">%</th>
                  </tr>
                </thead>
                <tbody>
                  {commodityData.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.hsCode}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{item.description}</td>
                      <td className="px-4 py-3 text-sm text-right font-semibold text-gray-900">${item.value}M</td>
                      <td className="px-4 py-3 text-sm text-right text-gray-600">{item.percentage}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Buyers and Competitors Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Top Buyers */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                {companyData.name} - Top {tradeType === 'import' ? 'Buyers' : 'Suppliers'}
              </h3>
              <div className="space-y-4">
                {topBuyers.map((buyer, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-3">{buyer.name}</h4>
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span className="text-gray-600">Total Value</span>
                        <div className="font-bold text-gray-900">${buyer.value}M</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Shipments</span>
                        <div className="font-bold text-gray-900">{buyer.shipments}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Competitors */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Top Competitors of {companyData.name}</h3>
              <div className="space-y-4">
                {competitors.map((competitor, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-3">{competitor.name}</h4>
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span className="text-gray-600">{tradeType === 'import' ? 'Import' : 'Export'} Turnover</span>
                        <div className="font-bold text-gray-900">${competitor.turnover}M</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Market</span>
                        <div className="font-bold text-gray-900">{competitor.market}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Shipments Table */}
          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Recent Shipments</h3>
              <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                <Download className="w-4 h-4" />
                Download CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">HS Code</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Description</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Port</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Quantity</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Value</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Buyer</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-900 uppercase">Origin</th>
                  </tr>
                </thead>
                <tbody>
                  {recentShipments.map((shipment, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-700">{shipment.date}</td>
                      <td className="px-4 py-3 text-sm font-medium text-blue-600">{shipment.hsCode}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{shipment.description}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{shipment.port}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{shipment.quantity}</td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">{shipment.value}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{shipment.buyer}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{shipment.origin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-600">
              <span>Showing 1 - 5 of 5</span>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50" disabled>
                Previous
              </button>
              <span className="px-3 py-1 bg-blue-600 text-white rounded">Page 1 of 1</span>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50" disabled>
                Next
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <details className="bg-gray-50 rounded-lg p-6 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                What is the data coverage for {companyData.name}?
                <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-gray-600">
                Our database covers shipment data from {companyData.period}, providing comprehensive insights into the company's trade activities.
              </p>
            </details>
            <details className="bg-gray-50 rounded-lg p-6 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                How frequently is the company data updated?
                <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-gray-600">
                Company data is updated in real-time as new shipment records become available from customs authorities.
              </p>
            </details>
            <details className="bg-gray-50 rounded-lg p-6 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                Can I download the shipment details?
                <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-gray-600">
                Yes, you can download detailed shipment data in CSV, Excel, or PDF format with an active subscription.
              </p>
            </details>
            <details className="bg-gray-50 rounded-lg p-6 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                What are the top products imported by this company?
                <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-gray-600">
                The top products are listed in the "Imports by Commodity" section above, including office machines, television apparatus, and wooden furniture.
              </p>
            </details>
            <details className="bg-gray-50 rounded-lg p-6 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                Which countries does {companyData.name} trade with?
                <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-gray-600">
                The company primarily trades with China, Japan, South Korea, Thailand, and Singapore, as shown in the country distribution chart.
              </p>
            </details>
            <details className="bg-gray-50 rounded-lg p-6 group">
              <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                How can I use this data for business decisions?
                <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-4 text-gray-600">
                This data helps identify potential partners, understand market trends, analyze competitor activities, and make informed decisions about market entry or expansion.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Unlock Global Trade Intelligence</h2>
          <p className="text-lg text-blue-100 mb-8">
            Access comprehensive trade intelligence to grow your business worldwide. Get real-time insights on 70M+ shipment records.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition">
              Try Free Demo
            </button>
            <button className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-800 transition border-2 border-white">
              Contact Sales
            </button>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Users className="w-5 h-5" />
                <span className="text-2xl font-bold">10,000+</span>
              </div>
              <div className="text-blue-100">Happy Clients</div>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <FileText className="w-5 h-5" />
                <span className="text-2xl font-bold">99.9%</span>
              </div>
              <div className="text-blue-100">Data Accuracy</div>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Ship className="w-5 h-5" />
                <span className="text-2xl font-bold">24/7</span>
              </div>
              <div className="text-blue-100">Support</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
