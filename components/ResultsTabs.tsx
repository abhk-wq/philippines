'use client'

import { useState } from 'react'

export default function ResultsTabs() {
  const [activeTab, setActiveTab] = useState('shipment')

  return (
    <>
      {/* Tabs */}
      <div className="relative mb-8">
        <div className="flex gap-1 sm:gap-2 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-1 sm:p-2 rounded-2xl border border-blue-100">
          <button
            onClick={() => setActiveTab('shipment')}
            className={`flex-1 px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-semibold rounded-xl transition-all duration-300 ${
              activeTab === 'shipment'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-[1.02]'
                : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
            }`}
          >
            <div className="flex items-center justify-center gap-1 sm:gap-2">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
              </svg>
              <span className="text-xs sm:text-sm md:text-base">Shipment</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('importer')}
            className={`flex-1 px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-semibold rounded-xl transition-all duration-300 ${
              activeTab === 'importer'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-[1.02]'
                : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
            }`}
          >
            <div className="flex items-center justify-center gap-1 sm:gap-2">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
              </svg>
              <span className="text-xs sm:text-sm md:text-base">Importer</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('supplier')}
            className={`flex-1 px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-semibold rounded-xl transition-all duration-300 ${
              activeTab === 'supplier'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-[1.02]'
                : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
            }`}
          >
            <div className="flex items-center justify-center gap-1 sm:gap-2">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span className="text-xs sm:text-sm md:text-base">Supplier</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('visualize')}
            className={`flex-1 px-2 sm:px-4 md:px-6 py-2 sm:py-3 font-semibold rounded-xl transition-all duration-300 ${
              activeTab === 'visualize'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-[1.02]'
                : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
            }`}
          >
            <div className="flex items-center justify-center gap-1 sm:gap-2">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
              <span className="text-xs sm:text-sm md:text-base">Visualize</span>
            </div>
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'shipment' && (
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-3 sm:p-4 md:p-6 shadow-xl">
          {/* Export Button */}
          <div className="flex justify-between items-center mb-4 sm:mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900">Shipment Data</h3>
            <div className="relative group">
              <button className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg text-sm sm:text-base">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="hidden sm:inline">Export</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                <div className="py-2">
                  <button className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all flex items-center gap-3 group/item">
                    <svg className="w-5 h-5 text-red-500 group-hover/item:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"/>
                    </svg>
                    <div>
                      <div className="font-semibold text-sm">Export as PDF</div>
                      <div className="text-xs text-gray-500">Download in PDF format</div>
                    </div>
                  </button>
                  <button className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all flex items-center gap-3 group/item">
                    <svg className="w-5 h-5 text-green-500 group-hover/item:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/>
                    </svg>
                    <div>
                      <div className="font-semibold text-sm">Export as Excel</div>
                      <div className="text-xs text-gray-500">Download in Excel format</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto -mx-3 sm:-mx-4 md:-mx-6 px-3 sm:px-4 md:px-6">
            <table className="w-full border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-b-2 border-blue-200">
                  <th className="text-left p-2 sm:p-3 md:p-4 font-bold text-gray-800 text-xs sm:text-sm md:text-base whitespace-nowrap">Date</th>
                  <th className="text-left p-2 sm:p-3 md:p-4 font-bold text-gray-800 text-xs sm:text-sm md:text-base whitespace-nowrap">HS Code</th>
                  <th className="text-left p-2 sm:p-3 md:p-4 font-bold text-gray-800 text-xs sm:text-sm md:text-base whitespace-nowrap">Product Description</th>
                  <th className="text-left p-2 sm:p-3 md:p-4 font-bold text-gray-800 text-xs sm:text-sm md:text-base whitespace-nowrap">Importer</th>
                  <th className="text-left p-2 sm:p-3 md:p-4 font-bold text-gray-800 text-xs sm:text-sm md:text-base whitespace-nowrap">Supplier</th>
                  <th className="text-left p-2 sm:p-3 md:p-4 font-bold text-gray-800 text-xs sm:text-sm md:text-base whitespace-nowrap">Origin Country</th>
                  <th className="text-left p-2 sm:p-3 md:p-4 font-bold text-gray-800 text-xs sm:text-sm md:text-base whitespace-nowrap">Quantity</th>
                  <th className="text-left p-2 sm:p-3 md:p-4 font-bold text-gray-800 text-xs sm:text-sm md:text-base whitespace-nowrap">Value (USD)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50 transition-all duration-300">
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Dec 15, 2024</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm">
                    <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-md">2710</span>
                  </td>
                  <td className="p-4 text-sm text-gray-700">Petroleum oils, crude</td>
                  <td className="p-4 text-sm font-medium text-gray-900">ABC Corporation</td>
                  <td className="p-4 text-sm text-gray-700">Oil Export Co.</td>
                  <td className="p-4 text-sm text-gray-700">United States</td>
                  <td className="p-4 text-sm text-gray-700">5,000 MT</td>
                  <td className="p-4 text-sm font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">$245,000</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50 transition-all duration-300">
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Dec 14, 2024</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm">
                    <span className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-bold shadow-md whitespace-nowrap">8517</span>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700">Mobile telephones</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm font-medium text-gray-900 whitespace-nowrap">XYZ Industries</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Tech Manufacturer Ltd</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">China</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">2,500 Units</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent whitespace-nowrap">$125,500</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50 transition-all duration-300">
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Dec 13, 2024</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm">
                    <span className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-bold shadow-md whitespace-nowrap">8703</span>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700">Motor cars and vehicles</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm font-medium text-gray-900 whitespace-nowrap">Global Trade Inc</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Auto Motors GmbH</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Germany</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">150 Units</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent whitespace-nowrap">$850,000</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50 transition-all duration-300">
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Dec 12, 2024</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm">
                    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-bold shadow-md whitespace-nowrap">8471</span>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700">Automatic data processing machines</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm font-medium text-gray-900 whitespace-nowrap">Tech Solutions Ltd</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Computer Corp Japan</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Japan</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">1,200 Units</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent whitespace-nowrap">$450,000</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50 transition-all duration-300">
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Dec 11, 2024</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm">
                    <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-bold shadow-md whitespace-nowrap">2710</span>
                  </td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700">Petroleum oils, refined</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm font-medium text-gray-900 whitespace-nowrap">Energy Import Co</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Refinery International</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">Saudi Arabia</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm text-gray-700 whitespace-nowrap">8,000 MT</td>
                  <td className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent whitespace-nowrap">$380,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center mt-6 sm:mt-8 gap-1 sm:gap-2 flex-wrap">
            <button className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all font-medium text-gray-700 text-xs sm:text-sm">
              <span className="hidden sm:inline">Previous</span>
              <span className="sm:hidden">Prev</span>
            </button>
            <button className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold shadow-lg shadow-blue-500/30 text-xs sm:text-sm">
              1
            </button>
            <button className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all font-medium text-gray-700 text-xs sm:text-sm">
              2
            </button>
            <button className="hidden sm:inline-block px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all font-medium text-gray-700 text-xs sm:text-sm">
              3
            </button>
            <button className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all font-medium text-gray-700 text-xs sm:text-sm">
              ...
            </button>
            <button className="hidden md:inline-block px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all font-medium text-gray-700 text-xs sm:text-sm">
              427
            </button>
            <button className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 border-2 border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all font-medium text-gray-700 text-xs sm:text-sm">
              Next
            </button>
          </div>
        </div>
      )}

      {activeTab === 'importer' && (
        <div className="space-y-5">
          <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-blue-100 rounded-2xl p-6 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3 sm:gap-0">
              <h4 className="font-bold text-lg sm:text-xl text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-indigo-600 transition-all">ABC Corporation</h4>
              <span className="text-xs sm:text-sm bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg font-bold shadow-md">Active</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-4 sm:gap-6 text-sm">
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Shipments</p>
                <p className="font-bold text-xl sm:text-2xl text-gray-900">1,245</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Value</p>
                <p className="font-bold text-xl sm:text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">$12.5M</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Top Product</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">Petroleum oils</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Main Origin</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">United States</p>
              </div>
            </div>
          </div>

          <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-indigo-100 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3 sm:gap-0">
              <h4 className="font-bold text-lg sm:text-xl text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-indigo-600 group-hover:to-purple-600 transition-all">XYZ Industries</h4>
              <span className="text-xs sm:text-sm bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg font-bold shadow-md">Active</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-sm">
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Shipments</p>
                <p className="font-bold text-xl sm:text-2xl text-gray-900">856</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Value</p>
                <p className="font-bold text-xl sm:text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">$8.2M</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Top Product</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">Mobile phones</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Main Origin</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">China</p>
              </div>
            </div>
          </div>

          <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-purple-100 rounded-2xl p-6 hover:border-purple-300 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500 to-blue-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3 sm:gap-0">
              <h4 className="font-bold text-lg sm:text-xl text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-600 group-hover:to-blue-600 transition-all">Global Trade Inc</h4>
              <span className="text-xs sm:text-sm bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg font-bold shadow-md">Active</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-sm">
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Shipments</p>
                <p className="font-bold text-xl sm:text-2xl text-gray-900">632</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Value</p>
                <p className="font-bold text-xl sm:text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">$15.8M</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Top Product</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">Motor vehicles</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Main Origin</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">Germany</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'supplier' && (
        <div className="space-y-5">
          <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-blue-100 rounded-2xl p-6 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3 sm:gap-0">
              <h4 className="font-bold text-lg sm:text-xl text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-indigo-600 transition-all">Oil Export Co.</h4>
              <span className="text-xs sm:text-sm bg-gradient-to-r from-blue-500 to-blue-600 text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg font-bold shadow-md">USA</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-4 sm:gap-6 text-sm">
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Exports</p>
                <p className="font-bold text-xl sm:text-2xl text-gray-900">2,150</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Value</p>
                <p className="font-bold text-xl sm:text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">$25.4M</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Main Product</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">Crude oil</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Top Buyer</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">ABC Corporation</p>
              </div>
            </div>
          </div>

          <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-indigo-100 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3 sm:gap-0">
              <h4 className="font-bold text-lg sm:text-xl text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-indigo-600 group-hover:to-purple-600 transition-all">Tech Manufacturer Ltd</h4>
              <span className="text-xs sm:text-sm bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg font-bold shadow-md">China</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-sm">
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Exports</p>
                <p className="font-bold text-xl sm:text-2xl text-gray-900">1,845</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Value</p>
                <p className="font-bold text-xl sm:text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">$18.6M</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Main Product</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">Electronics</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Top Buyer</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">XYZ Industries</p>
              </div>
            </div>
          </div>

          <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-purple-100 rounded-2xl p-6 hover:border-purple-300 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-[1.02]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500 to-blue-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-3 sm:gap-0">
              <h4 className="font-bold text-lg sm:text-xl text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-600 group-hover:to-blue-600 transition-all">Auto Motors GmbH</h4>
              <span className="text-xs sm:text-sm bg-gradient-to-r from-purple-500 to-purple-600 text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg font-bold shadow-md">Germany</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-sm">
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Exports</p>
                <p className="font-bold text-xl sm:text-2xl text-gray-900">987</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Total Value</p>
                <p className="font-bold text-xl sm:text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">$32.1M</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Main Product</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">Automobiles</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs mb-1 sm:mb-2 uppercase tracking-wide">Top Buyer</p>
                <p className="font-semibold text-sm sm:text-base text-gray-900">Global Trade Inc</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'visualize' && (
        <div className="space-y-6">
          <div className="relative bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 overflow-hidden border-2 border-blue-200">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'radial-gradient(circle, #3B82F6 1px, transparent 1px)',
              backgroundSize: '30px 30px'
            }}></div>
            
            {/* Blur Circles */}
            <div className="absolute top-10 right-10 w-40 h-40 bg-blue-300 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
            <div className="absolute bottom-10 left-10 w-40 h-40 bg-purple-300 rounded-full filter blur-3xl opacity-30 animate-pulse" style={{animationDelay: '1s'}}></div>
            
            <div className="relative z-10">
              <div className="text-center mb-8 sm:mb-10">
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mx-auto mb-4 sm:mb-6 shadow-xl">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                
                <h4 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Advanced Data Visualization
                  </span>
                </h4>
                
                <p className="text-base sm:text-lg text-gray-700 mb-4 sm:mb-6 max-w-2xl mx-auto px-4">
                  Transform complex trade data into actionable insights with our powerful visualization tools. Discover patterns, trends, and opportunities at a glance.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10">
                <div className="group bg-white/90 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-blue-100 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:rotate-12 transition-transform">
                    <span className="text-2xl sm:text-3xl">📊</span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-gray-900 mb-2">Trade Volume Trends</p>
                  <p className="text-xs sm:text-sm text-gray-600 mb-3">Track shipment volumes over time with interactive line and bar charts</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Time-series analysis</li>
                    <li>• Seasonal patterns</li>
                    <li>• YoY comparisons</li>
                  </ul>
                </div>
                
                <div className="group bg-white/90 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-indigo-100 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:rotate-12 transition-transform">
                    <span className="text-2xl sm:text-3xl">🌍</span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-gray-900 mb-2">Geographic Distribution</p>
                  <p className="text-xs sm:text-sm text-gray-600 mb-3">View trade by country and region with heat maps and flow diagrams</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Interactive world maps</li>
                    <li>• Regional breakdowns</li>
                    <li>• Trade route flows</li>
                  </ul>
                </div>
                
                <div className="group bg-white/90 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-purple-100 hover:border-purple-300 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:rotate-12 transition-transform">
                    <span className="text-2xl sm:text-3xl">📈</span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-gray-900 mb-2">Market Analysis</p>
                  <p className="text-xs sm:text-sm text-gray-600 mb-3">Analyze market share and growth with dynamic pie and scatter charts</p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Market share analysis</li>
                    <li>• Competitor tracking</li>
                    <li>• Growth indicators</li>
                  </ul>
                </div>
              </div>

              {/* Additional Features */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 mb-8 sm:mb-10 border border-gray-200">
                <h5 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">What You'll Get</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Real-Time Dashboard</p>
                      <p className="text-sm text-gray-600">Monitor your trade data with live, interactive dashboards</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Custom Reports</p>
                      <p className="text-sm text-gray-600">Generate and export customized visual reports</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">AI-Powered Insights</p>
                      <p className="text-sm text-gray-600">Automatic pattern detection and anomaly alerts</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Collaborative Tools</p>
                      <p className="text-sm text-gray-600">Share insights and collaborate with your team</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="text-center">
                <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-6 sm:p-8 shadow-2xl">
                  <h5 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3">
                    Ready to Visualize Your Trade Data?
                  </h5>
                  <p className="text-blue-100 mb-4 sm:mb-6 text-base sm:text-lg px-4">
                    See how our visualization tools can transform your business intelligence
                  </p>
                <a href='/schedule-demo' target='_blank'>  <button className="group bg-white text-blue-600 px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105 inline-flex items-center gap-2 sm:gap-3">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Schedule a Demo
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                    </svg>
                  </button></a>
                  <p className="text-blue-100 mt-4 text-sm">
                    ✓ Free 30-minute consultation • ✓ Live platform walkthrough • ✓ Custom solution demo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
