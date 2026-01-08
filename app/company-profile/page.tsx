'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CTA from '@/components/CTA';
import { Building2, Globe, Calendar, TrendingUp, TrendingDown, Ship, FileText, Users, Package, BarChart3, HelpCircle, Search } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useState } from 'react'
import AIOverview from '@/components/AIOverview';

export default function Companyprofile() {
    const [competitorTab, setCompetitorTab] = useState<'import' | 'export'>('import')
    const [buyerSupplierTab, setBuyerSupplierTab] = useState<'buyer' | 'supplier'>('buyer')
    const [commodityTab, setCommodityTab] = useState<'import' | 'export'>('import')
    const [countryTab, setCountryTab] = useState<'import' | 'export'>('import')
    const [turnoverTab, setTurnoverTab] = useState<'import' | 'export'>('import')
    const [searchQuery, setSearchQuery] = useState('')

    const companyData = {
        name: 'A & C Soluciones SA',
        title: 'Leading Import-Export Company',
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
        },
        competitors: {
            import: [
                { name: 'Global Trading Co', turnover: 62.5, market: 'Mexico', shipments: 3200 },
                { name: 'Asia Import Export', turnover: 48.3, market: 'Mexico', shipments: 2450 },
                { name: 'Pacific Solutions', turnover: 39.7, market: 'Mexico', shipments: 2100 },
            ],
            export: [
                { name: 'Export Masters Inc', turnover: 28.4, market: 'Mexico', shipments: 1850 },
                { name: 'Global Exporters', turnover: 21.6, market: 'Mexico', shipments: 1420 },
                { name: 'Trade Solutions SA', turnover: 18.9, market: 'Mexico', shipments: 1180 },
            ]
        },
        buyers: [
            { name: 'Tech Solutions Mexico', totalValue: 8.5, country: 'Mexico', orders: 245 },
            { name: 'Industrial Supply Co', totalValue: 6.3, country: 'Mexico', orders: 189 },
            { name: 'Manufacturing Partners', totalValue: 5.7, country: 'Mexico', orders: 156 },
        ],
        suppliers: [
            { name: 'Asia Manufacturing Ltd', totalValue: 15.2, country: 'China', orders: 412 },
            { name: 'Global Components Inc', totalValue: 11.8, country: 'Taiwan', orders: 328 },
            { name: 'Quality Parts Export', totalValue: 9.4, country: 'Japan', orders: 267 },
        ],
        commodities: {
            import: [
                { hsCode: '8471', description: 'Automatic data processing machines', value: 12.5, quantity: 850, share: 24.3 },
                { hsCode: '8528', description: 'Television apparatus and monitors', value: 9.8, quantity: 620, share: 19.0 },
                { hsCode: '9403', description: 'Other furniture and parts', value: 8.2, quantity: 540, share: 15.9 },
                { hsCode: '3926', description: 'Articles of plastics', value: 6.5, quantity: 425, share: 12.6 },
                { hsCode: '7308', description: 'Structures of iron or steel', value: 5.1, quantity: 320, share: 9.9 },
            ],
            export: [
                { hsCode: '0901', description: 'Coffee, whether or not roasted', value: 4.2, quantity: 380, share: 34.0 },
                { hsCode: '2008', description: 'Fruit, nuts and other edible parts', value: 3.1, quantity: 245, share: 25.1 },
                { hsCode: '6204', description: 'Women\'s suits, ensembles, jackets', value: 2.5, quantity: 185, share: 20.3 },
                { hsCode: '7113', description: 'Articles of jewelry', value: 1.6, quantity: 95, share: 13.0 },
                { hsCode: '9403', description: 'Other furniture and parts', value: 1.0, quantity: 68, share: 8.1 },
            ]
        },
        countries: {
            import: [
                { name: 'China', value: 28.5, shipments: 1450, share: 55.3, flag: '🇨🇳' },
                { name: 'United States', value: 12.3, shipments: 620, share: 23.9, flag: '🇺🇸' },
                { name: 'Japan', value: 5.8, shipments: 285, share: 11.3, flag: '🇯🇵' },
                { name: 'South Korea', value: 3.2, shipments: 180, share: 6.2, flag: '🇰🇷' },
                { name: 'Taiwan', value: 1.7, shipments: 95, share: 3.3, flag: '🇹🇼' },
            ],
            export: [
                { name: 'United States', value: 6.8, shipments: 420, share: 55.1, flag: '🇺🇸' },
                { name: 'Canada', value: 2.4, shipments: 185, share: 19.4, flag: '🇨🇦' },
                { name: 'Spain', value: 1.5, shipments: 125, share: 12.2, flag: '🇪🇸' },
                { name: 'Germany', value: 1.0, shipments: 85, share: 8.1, flag: '🇩🇪' },
                { name: 'France', value: 0.6, shipments: 55, share: 4.9, flag: '🇫🇷' },
            ]
        },
        turnoverDetails: {
            import: [
                { period: 'Q1 2024', value: 13.8, growth: 12.5, shipments: 680, trend: 'up' },
                { period: 'Q2 2024', value: 14.2, growth: 8.3, shipments: 710, trend: 'up' },
                { period: 'Q3 2024', value: 11.5, growth: -5.2, shipments: 590, trend: 'down' },
                { period: 'Q4 2024', value: 12.0, growth: 4.1, shipments: 610, trend: 'up' },
            ],
            export: [
                { period: 'Q1 2024', value: 2.8, growth: 15.2, shipments: 195, trend: 'up' },
                { period: 'Q2 2024', value: 3.2, growth: 18.6, shipments: 225, trend: 'up' },
                { period: 'Q3 2024', value: 3.0, growth: -6.3, shipments: 210, trend: 'down' },
                { period: 'Q4 2024', value: 3.3, growth: 10.0, shipments: 240, trend: 'up' },
            ]
        },
        recentShipments: [
            { id: 'SHP-2024-0891', date: '2024-12-10', product: 'Electronic Equipment', hsCode: '8471', country: 'China', type: 'Import', value: 1900, status: 'Delivered' },
            { id: 'SHP-2024-0890', date: '2024-12-08', product: 'Coffee Beans', hsCode: '0901', country: 'USA', type: 'Export', value: 89000, status: 'In Transit' },
            { id: 'SHP-2024-0889', date: '2024-12-05', product: 'Furniture Parts', hsCode: '9403', country: 'Japan', type: 'Import', value: 25600, status: 'Delivered' },
            { id: 'SHP-2024-0888', date: '2024-12-03', product: 'Plastic Articles', hsCode: '3926', country: 'South Korea', type: 'Import', value: 98000, status: 'Delivered' },
            { id: 'SHP-2024-0887', date: '2024-12-01', product: 'Textile Products', hsCode: '6204', country: 'Canada', type: 'Export', value: 67000, status: 'Customs' },
            { id: 'SHP-2024-0886', date: '2024-11-28', product: 'Steel Structures', hsCode: '7308', country: 'China', type: 'Import', value: 18900, status: 'Delivered' },
            { id: 'SHP-2024-0885', date: '2024-11-25', product: 'TV Monitors', hsCode: '8528', country: 'Taiwan', type: 'Import', value: 13400, status: 'Delivered' },
            { id: 'SHP-2024-0884', date: '2024-11-22', product: 'Food Products', hsCode: '2008', country: 'Spain', type: 'Export', value: 78000, status: 'In Transit' },
        ]
    }

    return(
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

            {/* Company Banner */}
            <section className="py-12 md:py-16 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 border-b ">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-left">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            {companyData.name}
                        </h1>
                        <p className="text-xl md:text-2xl text-white font-semibold mb-6">
                            {companyData.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-6 text-white mb-6">
                            <div className="flex items-center gap-2">
                                <Globe className="w-5 h-5 text-white" />
                                <span className="font-medium">{companyData.country}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-white" />
                                <span className="font-medium">{companyData.period}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-white" />
                                <span className="font-medium">Import-Export Business</span>
                            </div>
                        </div>
                        <p className="text-white text-opacity-90 max-w-3xl text-lg">
                            {companyData.description}
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 md:py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Annual Turnover */}
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 shadow-lg hover:shadow-xl transition">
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
                                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                                        View shipments →
                                    </button>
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
                                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                                        View shipments →
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Annual Shipments */}
                        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100 shadow-lg hover:shadow-xl transition">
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
                                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                                        View details →
                                    </button>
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
                                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                                        View details →
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-12 md:py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Left Column - Quick Navigation */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-xl border-2 border-gray-200 shadow-sm sticky top-4">
                                <div className="p-4 border-b border-gray-200">
                                    <h3 className="text-lg font-semibold text-gray-900">Quick Navigation</h3>
                                </div>
                                <nav className="p-2">
                                    <a href="#overview" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition">
                                        <FileText className="w-5 h-5" />
                                        <span className="font-medium">Overview</span>
                                    </a>
                                    <a href="#turnover" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition">
                                        <TrendingUp className="w-5 h-5" />
                                        <span className="font-medium">Annual Turnover</span>
                                    </a>
                                    <a href="#countries" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition">
                                        <Globe className="w-5 h-5" />
                                        <span className="font-medium">Countries</span>
                                    </a>
                                    <a href="#commodities" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition">
                                        <Package className="w-5 h-5" />
                                        <span className="font-medium">Commodities</span>
                                    </a>
                                    <a href="#buyers" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition">
                                        <Users className="w-5 h-5" />
                                        <span className="font-medium">Buyers/Suppliers</span>
                                    </a>
                                    <a href="#competitors" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition">
                                        <BarChart3 className="w-5 h-5" />
                                        <span className="font-medium">Competitor Analysis</span>
                                    </a>
                                    <a href="#faqs" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition">
                                        <HelpCircle className="w-5 h-5" />
                                        <span className="font-medium">FAQs</span>
                                    </a>
                                </nav>
                            </div>
                        </div>

                        {/* Right Column - Content */}
                        <div className="lg:col-span-9">
                            <div className="space-y-6">
                                {/* Overview Section */}
                                <div id="overview" className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Company Overview</h3>
                                    <p className="text-gray-600 mb-6">
                                        {companyData.description}
                                    </p>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                        <div className="bg-blue-50 rounded-lg p-4">
                                            <div className="text-sm text-gray-600 mb-1">Total Turnover</div>
                                            <div className="text-2xl font-bold text-blue-600">
                                                ${(companyData.annualTurnover.import + companyData.annualTurnover.export).toFixed(2)}M
                                            </div>
                                        </div>
                                        <div className="bg-green-50 rounded-lg p-4">
                                            <div className="text-sm text-gray-600 mb-1">Total Shipments</div>
                                            <div className="text-2xl font-bold text-green-600">
                                                {(companyData.annualShipments.import + companyData.annualShipments.export).toFixed(2)}K
                                            </div>
                                        </div>
                                        <div className="bg-purple-50 rounded-lg p-4">
                                            <div className="text-sm text-gray-600 mb-1">Active Since</div>
                                            <div className="text-2xl font-bold text-purple-600">2018</div>
                                        </div>
                                    </div>

                                    {/* Recent Shipments Section */}
                                    <div className="mt-8">
                                        <div className="flex items-center justify-between mb-6">
                                            <h4 className="text-xl font-bold text-gray-900">Recent Shipments</h4>
                                            <div className="relative w-full max-w-md">
                                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                <input
                                                    type="text"
                                                    placeholder="Search by ID, product, country, or HS code..."
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
                                                />
                                            </div>
                                        </div>

                                        {/* Shipments Table */}
                                        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                                            <table className="w-full">
                                                <thead>
                                                    <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                                                        <th className="text-left py-4 px-6 font-bold text-sm uppercase tracking-wider">Date</th>
                                                        <th className="text-left py-4 px-6 font-bold text-sm uppercase tracking-wider">Product</th>
                                                        <th className="text-center py-4 px-6 font-bold text-sm uppercase tracking-wider">HS Code</th>
                                                        <th className="text-left py-4 px-6 font-bold text-sm uppercase tracking-wider">Country</th>
                                                        <th className="text-center py-4 px-6 font-bold text-sm uppercase tracking-wider">Type</th>
                                                        <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Value (USD)</th>
                                                        <th className="text-center py-4 px-6 font-bold text-sm uppercase tracking-wider">Status</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="bg-white divide-y divide-gray-100">
                                                    {companyData.recentShipments
                                                        .filter(shipment => 
                                                            searchQuery === '' ||
                                                            shipment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                                            shipment.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                                            shipment.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                                            shipment.hsCode.toLowerCase().includes(searchQuery.toLowerCase())
                                                        )
                                                        .map((shipment, index) => (
                                                            <tr key={shipment.id} className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200">
                                                                <td className="py-4 px-6">
                                                                    <div className="flex items-center gap-2">
                                                                        <Calendar className="w-4 h-4 text-gray-500" />
                                                                        <span className="text-gray-700 font-medium">{shipment.date}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="py-4 px-6">
                                                                    <div className="flex items-center gap-2">
                                                                        <div className={`w-1.5 h-8 rounded-full ${
                                                                            index % 5 === 0 ? 'bg-gradient-to-b from-blue-500 to-blue-600' :
                                                                            index % 5 === 1 ? 'bg-gradient-to-b from-indigo-500 to-indigo-600' :
                                                                            index % 5 === 2 ? 'bg-gradient-to-b from-purple-500 to-purple-600' :
                                                                            index % 5 === 3 ? 'bg-gradient-to-b from-pink-500 to-pink-600' :
                                                                            'bg-gradient-to-b from-rose-500 to-rose-600'
                                                                        }`}></div>
                                                                        <span className="text-gray-900 font-medium">{shipment.product}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="py-4 px-6 text-center">
                                                                    <span className="font-mono text-sm font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-md">
                                                                        {shipment.hsCode}
                                                                    </span>
                                                                </td>
                                                                <td className="py-4 px-6">
                                                                    <div className="flex items-center gap-2">
                                                                        <Globe className="w-4 h-4 text-gray-500" />
                                                                        <span className="text-gray-900 font-medium">{shipment.country}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="py-4 px-6 text-center">
                                                                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg font-semibold text-sm ${
                                                                        shipment.type === 'Import'
                                                                            ? 'bg-blue-100 text-blue-700 border border-blue-200'
                                                                            : 'bg-green-100 text-green-700 border border-green-200'
                                                                    }`}>
                                                                        {shipment.type === 'Import' ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                                                                        {shipment.type}
                                                                    </span>
                                                                </td>
                                                                <td className="py-4 px-6 text-right">
                                                                    <span className="font-bold text-gray-900 text-base">
                                                                        ${shipment.value.toLocaleString()}
                                                                    </span>
                                                                </td>
                                                                <td className="py-4 px-6 text-center">
                                                                    <span className={`inline-block px-3 py-1 rounded-full font-semibold text-xs ${
                                                                        shipment.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                                                        shipment.status === 'In Transit' ? 'bg-blue-100 text-blue-700' :
                                                                        'bg-yellow-100 text-yellow-700'
                                                                    }`}>
                                                                        {shipment.status}
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    }
                                                </tbody>
                                            </table>
                                        </div>
                                        
                                        {companyData.recentShipments.filter(shipment => 
                                            searchQuery === '' ||
                                            shipment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                            shipment.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                            shipment.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                            shipment.hsCode.toLowerCase().includes(searchQuery.toLowerCase())
                                        ).length === 0 && (
                                            <div className="text-center py-8 text-gray-500">
                                                <Search className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                                                <p className="text-lg font-medium">No shipments found</p>
                                                <p className="text-sm">Try adjusting your search query</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Turnover Section */}
                                <div id="turnover" className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Annual Turnover Details</h3>
                                    <p className="text-gray-600 mb-6">Quarterly breakdown with growth trends and shipment analysis</p>
                                    
                                    {/* Summary Cards */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                        <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                                            <div>
                                                <div className="text-sm text-gray-600">Import Turnover</div>
                                                <div className="text-3xl font-bold text-blue-600">${companyData.annualTurnover.import}M</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-sm text-gray-600">Share</div>
                                                <div className="text-2xl font-bold text-gray-900">
                                                    {((companyData.annualTurnover.import / (companyData.annualTurnover.import + companyData.annualTurnover.export)) * 100).toFixed(1)}%
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                                            <div>
                                                <div className="text-sm text-gray-600">Export Turnover</div>
                                                <div className="text-3xl font-bold text-green-600">${companyData.annualTurnover.export}M</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-sm text-gray-600">Share</div>
                                                <div className="text-2xl font-bold text-gray-900">
                                                    {((companyData.annualTurnover.export / (companyData.annualTurnover.import + companyData.annualTurnover.export)) * 100).toFixed(1)}%
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Tabs */}
                                    <div className="flex gap-3 mb-6">
                                        <button
                                            onClick={() => setTurnoverTab('import')}
                                            className={`px-6 py-3 rounded-lg font-semibold transition ${
                                                turnoverTab === 'import'
                                                    ? 'bg-blue-600 text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            Import Breakdown
                                        </button>
                                        <button
                                            onClick={() => setTurnoverTab('export')}
                                            className={`px-6 py-3 rounded-lg font-semibold transition ${
                                                turnoverTab === 'export'
                                                    ? 'bg-blue-600 text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            Export Breakdown
                                        </button>
                                    </div>

                                    {/* Turnover Table */}
                                    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                                                    <th className="text-left py-4 px-6 font-bold text-sm uppercase tracking-wider">Period</th>
                                                    <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Trade Value</th>
                                                    <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Shipments</th>
                                                    <th className="text-center py-4 px-6 font-bold text-sm uppercase tracking-wider">Growth Rate</th>
                                                    <th className="text-center py-4 px-6 font-bold text-sm uppercase tracking-wider">Trend</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-100">
                                                {companyData.turnoverDetails[turnoverTab].map((item, index) => {
                                                    const maxValue = Math.max(...companyData.turnoverDetails[turnoverTab].map(i => i.value))
                                                    const barWidth = (item.value / maxValue) * 100
                                                    return (
                                                        <tr key={index} className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200">
                                                            <td className="py-5 px-6">
                                                                <div className="flex items-center gap-3">
                                                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow ${
                                                                        index === 0 ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                                                                        index === 1 ? 'bg-gradient-to-br from-indigo-500 to-indigo-600' :
                                                                        index === 2 ? 'bg-gradient-to-br from-purple-500 to-purple-600' :
                                                                        'bg-gradient-to-br from-pink-500 to-pink-600'
                                                                    }`}>
                                                                        <BarChart3 className="w-5 h-5 text-white" />
                                                                    </div>
                                                                    <span className="font-bold text-gray-900 text-base">{item.period}</span>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6">
                                                                <div className="flex flex-col items-end gap-2">
                                                                    <div className="inline-flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg border border-green-200">
                                                                        <span className="font-bold text-green-700 text-lg">${item.value}M</span>
                                                                    </div>
                                                                    <div className="w-full max-w-[150px] h-2 bg-gray-200 rounded-full overflow-hidden">
                                                                        <div 
                                                                            className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all duration-500"
                                                                            style={{ width: `${barWidth}%` }}
                                                                        ></div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6 text-right">
                                                                <div className="inline-flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                                                                    <Ship className="w-4 h-4 text-gray-600" />
                                                                    <span className="font-semibold text-gray-900 text-base">{item.shipments}</span>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6">
                                                                <div className="flex items-center justify-center gap-2">
                                                                    <div className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg font-bold ${
                                                                        item.growth >= 0 
                                                                            ? 'bg-green-100 text-green-700 border border-green-200' 
                                                                            : 'bg-red-100 text-red-700 border border-red-200'
                                                                    }`}>
                                                                        {item.growth >= 0 ? (
                                                                            <TrendingUp className="w-4 h-4" />
                                                                        ) : (
                                                                            <TrendingDown className="w-4 h-4" />
                                                                        )}
                                                                        <span>{item.growth >= 0 ? '+' : ''}{item.growth}%</span>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6">
                                                                <div className="flex justify-center">
                                                                    <div className={`w-20 h-8 rounded-lg flex items-center justify-center font-semibold text-sm ${
                                                                        item.trend === 'up'
                                                                            ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md'
                                                                            : 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-md'
                                                                    }`}>
                                                                        {item.trend === 'up' ? '↗ UP' : '↘ DOWN'}
                                                                    </div>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    )
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Placeholder sections for other content */}
                                <div id="countries" className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Trading Countries</h3>
                                    
                                    {/* Tabs */}
                                    <div className="flex gap-3 mb-6">
                                        <button
                                            onClick={() => setCountryTab('import')}
                                            className={`px-6 py-3 rounded-lg font-semibold transition ${
                                                countryTab === 'import'
                                                    ? 'bg-blue-600 text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            Import From
                                        </button>
                                        <button
                                            onClick={() => setCountryTab('export')}
                                            className={`px-6 py-3 rounded-lg font-semibold transition ${
                                                countryTab === 'export'
                                                    ? 'bg-blue-600 text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            Export To
                                        </button>
                                    </div>

                                    {/* Countries Table */}
                                    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                                                    <th className="text-left py-4 px-6 font-bold text-sm uppercase tracking-wider">Country</th>
                                                    <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Trade Value</th>
                                                    <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Shipments</th>
                                                    <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Market Share</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-100">
                                                {companyData.countries[countryTab].map((country, index) => (
                                                    <tr key={index} className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200">
                                                        <td className="py-5 px-6">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-2xl shadow-md group-hover:shadow-lg transition-shadow">
                                                                    {country.flag}
                                                                </div>
                                                                <div>
                                                                    <div className="font-bold text-gray-900 text-base">{country.name}</div>
                                                                    {index === 0 && (
                                                                        <div className="text-xs font-semibold text-blue-600 mt-1">Primary Market</div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="py-5 px-6 text-right">
                                                            <div className="inline-flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg border border-green-200">
                                                                <TrendingUp className="w-4 h-4 text-green-600" />
                                                                <span className="font-bold text-green-700 text-lg">${country.value}M</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-5 px-6 text-right">
                                                            <div className="inline-flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                                                                <Ship className="w-4 h-4 text-gray-600" />
                                                                <span className="font-semibold text-gray-900 text-base">{country.shipments}</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-5 px-6">
                                                            <div className="flex items-center gap-3 justify-end">
                                                                <div className="w-32 h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                                                                    <div 
                                                                        className={`h-full rounded-full transition-all duration-500 ${
                                                                            index === 0 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                                                                            index === 1 ? 'bg-gradient-to-r from-indigo-500 to-indigo-600' :
                                                                            index === 2 ? 'bg-gradient-to-r from-purple-500 to-purple-600' :
                                                                            index === 3 ? 'bg-gradient-to-r from-pink-500 to-pink-600' :
                                                                            'bg-gradient-to-r from-rose-500 to-rose-600'
                                                                        }`}
                                                                        style={{ width: `${country.share}%` }}
                                                                    ></div>
                                                                </div>
                                                                <span className="font-bold text-gray-900 text-base min-w-[55px] text-right">
                                                                    {country.share}%
                                                                </span>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div id="commodities" className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Top Commodities</h3>
                                    
                                    {/* Tabs */}
                                    <div className="flex gap-3 mb-6">
                                        <button
                                            onClick={() => setCommodityTab('import')}
                                            className={`px-6 py-3 rounded-lg font-semibold transition ${
                                                commodityTab === 'import'
                                                    ? 'bg-blue-600 text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            Import Commodities
                                        </button>
                                        <button
                                            onClick={() => setCommodityTab('export')}
                                            className={`px-6 py-3 rounded-lg font-semibold transition ${
                                                commodityTab === 'export'
                                                    ? 'bg-blue-600 text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            Export Commodities
                                        </button>
                                    </div>

                                    {/* Commodities Table */}
                                    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                                                    <th className="text-left py-4 px-6 font-bold text-sm uppercase tracking-wider">HS Code</th>
                                                    <th className="text-left py-4 px-6 font-bold text-sm uppercase tracking-wider">Commodity Description</th>
                                                    <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Trade Value</th>
                                                    <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Shipments</th>
                                                    <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Market Share</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-100">
                                                {companyData.commodities[commodityTab].map((commodity, index) => (
                                                    <tr key={index} className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200">
                                                        <td className="py-5 px-6">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                                                                    <Package className="w-5 h-5 text-white" />
                                                                </div>
                                                                <span className="font-mono text-base font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-md">
                                                                    {commodity.hsCode}
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td className="py-5 px-6">
                                                            <div className="flex items-center gap-2">
                                                                <div className={`w-1.5 h-8 rounded-full ${
                                                                    index === 0 ? 'bg-gradient-to-b from-blue-500 to-blue-600' :
                                                                    index === 1 ? 'bg-gradient-to-b from-indigo-500 to-indigo-600' :
                                                                    index === 2 ? 'bg-gradient-to-b from-purple-500 to-purple-600' :
                                                                    index === 3 ? 'bg-gradient-to-b from-pink-500 to-pink-600' :
                                                                    'bg-gradient-to-b from-rose-500 to-rose-600'
                                                                }`}></div>
                                                                <span className="text-gray-900 font-medium text-base">{commodity.description}</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-5 px-6 text-right">
                                                            <div className="inline-flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg border border-green-200">
                                                                <TrendingUp className="w-4 h-4 text-green-600" />
                                                                <span className="font-bold text-green-700 text-lg">${commodity.value}M</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-5 px-6 text-right">
                                                            <div className="inline-flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                                                                <Ship className="w-4 h-4 text-gray-600" />
                                                                <span className="font-semibold text-gray-900 text-base">{commodity.quantity}</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-5 px-6">
                                                            <div className="flex flex-col items-end gap-2">
                                                                <div className="flex items-center gap-3 w-full justify-end">
                                                                    <div className="flex-1 max-w-[120px] h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                                                                        <div 
                                                                            className={`h-full rounded-full transition-all duration-500 ${
                                                                                index === 0 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                                                                                index === 1 ? 'bg-gradient-to-r from-indigo-500 to-indigo-600' :
                                                                                index === 2 ? 'bg-gradient-to-r from-purple-500 to-purple-600' :
                                                                                index === 3 ? 'bg-gradient-to-r from-pink-500 to-pink-600' :
                                                                                'bg-gradient-to-r from-rose-500 to-rose-600'
                                                                            }`}
                                                                            style={{ width: `${commodity.share}%` }}
                                                                        ></div>
                                                                    </div>
                                                                    <span className="font-bold text-gray-900 text-base min-w-[50px] text-right">
                                                                        {commodity.share}%
                                                                    </span>
                                                                </div>
                                                                {index === 0 && (
                                                                    <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                                                                        Top Product
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div id="buyers" className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Buyers & Suppliers Network</h3>
                                    
                                    {/* Tabs */}
                                    <div className="flex gap-3 mb-6">
                                        <button
                                            onClick={() => setBuyerSupplierTab('buyer')}
                                            className={`px-6 py-3 rounded-lg font-semibold transition ${
                                                buyerSupplierTab === 'buyer'
                                                    ? 'bg-blue-600 text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            Top Buyers
                                        </button>
                                        <button
                                            onClick={() => setBuyerSupplierTab('supplier')}
                                            className={`px-6 py-3 rounded-lg font-semibold transition ${
                                                buyerSupplierTab === 'supplier'
                                                    ? 'bg-blue-600 text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            Top Suppliers
                                        </button>
                                    </div>

                                    {/* Buyer/Supplier Table */}
                                    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                                                    <th className="text-left py-4 px-6 font-bold text-sm uppercase tracking-wider">Rank</th>
                                                    <th className="text-left py-4 px-6 font-bold text-sm uppercase tracking-wider">Company Name</th>
                                                    <th className="text-left py-4 px-6 font-bold text-sm uppercase tracking-wider">Country</th>
                                                    <th className="text-right py-4 px-6 font-bold text-sm uppercase tracking-wider">Total Value</th>
                                                    <th className="text-center py-4 px-6 font-bold text-sm uppercase tracking-wider">Orders</th>
                                                    <th className="text-center py-4 px-6 font-bold text-sm uppercase tracking-wider">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-100">
                                                {buyerSupplierTab === 'buyer' ? (
                                                    companyData.buyers.map((buyer, index) => (
                                                        <tr key={index} className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200">
                                                            <td className="py-5 px-6">
                                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-md ${
                                                                    index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                                                                    index === 1 ? 'bg-gradient-to-br from-gray-400 to-gray-600' :
                                                                    index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                                                                    'bg-gradient-to-br from-blue-500 to-blue-600'
                                                                }`}>
                                                                    #{index + 1}
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6">
                                                                <div className="flex items-center gap-3">
                                                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                                                                        <Building2 className="w-6 h-6 text-white" />
                                                                    </div>
                                                                    <div>
                                                                        <div className="font-bold text-gray-900 text-base">{buyer.name}</div>
                                                                        {index === 0 && (
                                                                            <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full mt-1">
                                                                                Top Partner
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6">
                                                                <div className="flex items-center gap-2">
                                                                    <Globe className="w-4 h-4 text-gray-600" />
                                                                    <span className="font-medium text-gray-900">{buyer.country}</span>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6 text-right">
                                                                <div className="inline-flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg border border-green-200">
                                                                    <TrendingUp className="w-4 h-4 text-green-600" />
                                                                    <span className="font-bold text-green-700 text-lg">${buyer.totalValue}M</span>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6 text-center">
                                                                <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                                                                    <Ship className="w-4 h-4 text-blue-600" />
                                                                    <span className="font-bold text-blue-700 text-base">{buyer.orders}</span>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6 text-center">
                                                                <button className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all text-sm">
                                                                    View Profile
                                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                                    </svg>
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    companyData.suppliers.map((supplier, index) => (
                                                        <tr key={index} className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200">
                                                            <td className="py-5 px-6">
                                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-md ${
                                                                    index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                                                                    index === 1 ? 'bg-gradient-to-br from-gray-400 to-gray-600' :
                                                                    index === 2 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                                                                    'bg-gradient-to-br from-blue-500 to-blue-600'
                                                                }`}>
                                                                    #{index + 1}
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6">
                                                                <div className="flex items-center gap-3">
                                                                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                                                                        <Building2 className="w-6 h-6 text-white" />
                                                                    </div>
                                                                    <div>
                                                                        <div className="font-bold text-gray-900 text-base">{supplier.name}</div>
                                                                        {index === 0 && (
                                                                            <span className="inline-block text-xs font-semibold text-purple-600 bg-purple-100 px-2 py-1 rounded-full mt-1">
                                                                                Top Partner
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6">
                                                                <div className="flex items-center gap-2">
                                                                    <Globe className="w-4 h-4 text-gray-600" />
                                                                    <span className="font-medium text-gray-900">{supplier.country}</span>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6 text-right">
                                                                <div className="inline-flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg border border-green-200">
                                                                    <TrendingUp className="w-4 h-4 text-green-600" />
                                                                    <span className="font-bold text-green-700 text-lg">${supplier.totalValue}M</span>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6 text-center">
                                                                <div className="inline-flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-lg border border-purple-200">
                                                                    <Ship className="w-4 h-4 text-purple-600" />
                                                                    <span className="font-bold text-purple-700 text-base">{supplier.orders}</span>
                                                                </div>
                                                            </td>
                                                            <td className="py-5 px-6 text-center">
                                                                <button className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all text-sm">
                                                                    View Profile
                                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                                    </svg>
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                <div id="competitors" className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Competitor Analysis</h3>
                                    
                                    {/* Tabs */}
                                    <div className="flex gap-3 mb-6">
                                        <button
                                            onClick={() => setCompetitorTab('import')}
                                            className={`px-6 py-3 rounded-lg font-semibold transition ${
                                                competitorTab === 'import'
                                                    ? 'bg-blue-600 text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            Import Competitors
                                        </button>
                                        <button
                                            onClick={() => setCompetitorTab('export')}
                                            className={`px-6 py-3 rounded-lg font-semibold transition ${
                                                competitorTab === 'export'
                                                    ? 'bg-blue-600 text-white shadow-md'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            Export Competitors
                                        </button>
                                    </div>

                                    {/* Competitor Cards */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        {companyData.competitors[competitorTab].map((competitor, index) => (
                                            <div key={index} className="group relative bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-xl transition-all duration-300">
                                                {/* Rank Badge */}
                                                <div className={`absolute -top-3 -left-3 w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shadow-lg ${
                                                    index === 0 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                                                    index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                                                    'bg-gradient-to-br from-orange-400 to-orange-600'
                                                }`}>
                                                    #{index + 1}
                                                </div>

                                                {/* Company Icon */}
                                                <div className="flex items-start gap-4 mb-4">
                                                    <div className={`w-14 h-14 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow ${
                                                        index === 0 ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                                                        index === 1 ? 'bg-gradient-to-br from-indigo-500 to-indigo-600' :
                                                        'bg-gradient-to-br from-purple-500 to-purple-600'
                                                    }`}>
                                                        <Building2 className="w-7 h-7 text-white" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition">{competitor.name}</h4>
                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <Globe className="w-4 h-4" />
                                                            <span>{competitor.market}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Stats Grid */}
                                                <div className="grid grid-cols-2 gap-4 mb-4">
                                                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <TrendingUp className="w-4 h-4 text-green-600" />
                                                            <span className="text-xs font-semibold text-gray-600 uppercase">Turnover</span>
                                                        </div>
                                                        <div className="text-2xl font-bold text-green-700">${competitor.turnover}M</div>
                                                    </div>
                                                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <Ship className="w-4 h-4 text-blue-600" />
                                                            <span className="text-xs font-semibold text-gray-600 uppercase">Shipments</span>
                                                        </div>
                                                        <div className="text-2xl font-bold text-blue-700">{competitor.shipments.toLocaleString()}</div>
                                                    </div>
                                                </div>

                                                {/* Performance Bar */}
                                                <div className="mb-4">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-sm font-semibold text-gray-700">Market Performance</span>
                                                        <span className="text-sm font-bold text-gray-900">{(85 - index * 5)}%</span>
                                                    </div>
                                                    <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                                                        <div 
                                                            className={`h-full rounded-full transition-all duration-500 ${
                                                                index === 0 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                                                                index === 1 ? 'bg-gradient-to-r from-indigo-500 to-indigo-600' :
                                                                'bg-gradient-to-r from-purple-500 to-purple-600'
                                                            }`}
                                                            style={{ width: `${85 - index * 5}%` }}
                                                        ></div>
                                                    </div>
                                                </div>

                                                {/* Action Button */}
                                                <button className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2">
                                                    <span>View Detailed Analysis</span>
                                                    <BarChart3 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div id="faqs" className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h3>
                                    <Accordion type="single" collapsible className="w-full">
                                        <AccordionItem value="item-1">
                                            <AccordionTrigger className="text-left font-semibold">
                                                What is the data coverage for {companyData.name}?
                                            </AccordionTrigger>
                                            <AccordionContent>
                                                Our database covers shipment data from {companyData.period}, providing comprehensive insights into the company's trade activities including imports, exports, and trading partners.
                                            </AccordionContent>
                                        </AccordionItem>

                                        <AccordionItem value="item-2">
                                            <AccordionTrigger className="text-left font-semibold">
                                                How frequently is the company data updated?
                                            </AccordionTrigger>
                                            <AccordionContent>
                                                Company data is updated in real-time as new shipment records become available from customs authorities. We ensure you have access to the most current trade information.
                                            </AccordionContent>
                                        </AccordionItem>

                                        <AccordionItem value="item-3">
                                            <AccordionTrigger className="text-left font-semibold">
                                                Can I download the shipment details?
                                            </AccordionTrigger>
                                            <AccordionContent>
                                                Yes, you can download detailed shipment data in CSV, Excel, or PDF format with an active subscription. Export features allow you to analyze data offline.
                                            </AccordionContent>
                                        </AccordionItem>

                                        <AccordionItem value="item-4">
                                            <AccordionTrigger className="text-left font-semibold">
                                                What are the top products traded by this company?
                                            </AccordionTrigger>
                                            <AccordionContent>
                                                The company primarily trades in office machines, television apparatus, wooden furniture, plastic articles, and iron/steel structures. Detailed commodity breakdowns are available in the Commodities section above.
                                            </AccordionContent>
                                        </AccordionItem>

                                        <AccordionItem value="item-5">
                                            <AccordionTrigger className="text-left font-semibold">
                                                Which countries does {companyData.name} trade with?
                                            </AccordionTrigger>
                                            <AccordionContent>
                                                The company primarily trades with countries in Asia including China, Japan, South Korea, Thailand, and Singapore. Complete country distribution is shown in the Countries section.
                                            </AccordionContent>
                                        </AccordionItem>

                                        <AccordionItem value="item-6">
                                            <AccordionTrigger className="text-left font-semibold">
                                                How can I use this data for business decisions?
                                            </AccordionTrigger>
                                            <AccordionContent>
                                                This data helps identify potential partners, understand market trends, analyze competitor activities, evaluate supplier reliability, and make informed decisions about market entry or expansion strategies.
                                            </AccordionContent>
                                        </AccordionItem>
                                    </Accordion>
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
    );
}