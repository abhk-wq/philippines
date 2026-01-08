'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Check, X } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useState } from 'react'
import AIOverview from '@/components/AIOverview'

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual')

  const plans = [
    {
      name: 'Starter',
      badge: null,
      description: 'Perfect for small businesses and startups exploring Mexico trade data',
      monthlyPrice: 250,
      annualPrice: 1400,
      color: 'blue',
      features: [
        { text: '11 Countries', included: true },
        { text: '500 Searches/Month', included: true },
        { text: '360K Download Credits', included: true },
        { text: 'Shipment Data from Jan 2020', included: true },
        { text: 'Unlimited Shipment Records View', included: true },
        { text: '5,000 Contact Info Credits (Email & Phone)', included: true },
        { text: '1 User Account', included: true },
        { text: 'Basic Email Support', included: true },
        { text: 'Add to Favorites - Unlimited', included: true },
        { text: 'Visualizations & Charts', included: true },
        { text: 'Company Profile View - Unlimited', included: true },
        { text: 'Trade Relationship Analysis', included: true },
        { text: 'Data Export (CSV/Excel)', included: true },
      ]
    },
    {
      name: 'Essential',
      badge: 'Popular',
      description: 'Best value for growing businesses needing comprehensive trade insights',
      monthlyPrice: 500,
      annualPrice: 4000,
      color: 'indigo',
      popular: true,
      features: [
        { text: '31 Countries', included: true },
        { text: 'Unlimited Searches', included: true },
        { text: '1.08M Download Credits', included: true },
        { text: 'Shipment Data from Jan 2019', included: true },
        { text: 'Unlimited Shipment Records View', included: true },
        { text: '10,000 Contact Info Credits (Email & Phone)', included: true },
        { text: '5 User Accounts', included: true },
        { text: 'Priority Email, Chat & Phone Support', included: true },
        { text: 'Add to Favorites - Unlimited', included: true },
        { text: 'Visualizations & Charts', included: true },
        { text: 'Company Profile View - Unlimited', included: true },
        { text: 'Trade Relationship Analysis', included: true },
        { text: 'Roll Over Credits to Next Year', included: true },
        { text: 'Advanced Market Intelligence', included: true },
        { text: 'Competitor Analysis Tools', included: true },
        { text: 'Custom Report Generation', included: true },
        { text: 'Data Export (CSV/Excel/PDF)', included: true },
      ]
    },
    {
      name: 'Expert',
      badge: null,
      description: 'Advanced solution with dedicated support for large teams and enterprises',
      monthlyPrice: 1200,
      annualPrice: 9000,
      color: 'purple',
      features: [
        { text: '62 Countries', included: true },
        { text: 'Unlimited Searches', included: true },
        { text: '2.4M Download Credits', included: true },
        { text: 'Shipment Data from Jan 2010', included: true },
        { text: 'Unlimited Shipment Records View', included: true },
        { text: '30,000 Contact Info Credits (Email & Phone)', included: true },
        { text: '10 User Accounts', included: true },
        { text: 'Dedicated Account Manager', included: true },
        { text: '24/7 Priority Support (Email, Chat & Phone)', included: true },
        { text: 'Add to Favorites - Unlimited', included: true },
        { text: 'Advanced Visualizations & Dashboards', included: true },
        { text: 'Company Profile View - Unlimited', included: true },
        { text: 'Trade Relationship Analysis', included: true },
        { text: 'Roll Over Credits to Next Year', included: true },
        { text: 'Advanced Market Intelligence', included: true },
        { text: 'Competitor Analysis & Tracking', included: true },
        { text: 'Custom Report Generation', included: true },
        { text: 'API Access', included: true },
        { text: 'Data Export (All Formats)', included: true },
        { text: 'Real-time Alerts & Notifications', included: true },
        { text: 'SLA Guarantee', included: true },
      ]
    },
    {
      name: 'Customized Plan',
      badge: null,
      description: 'Tailored solution designed specifically for your unique business requirements',
      monthlyPrice: null,
      annualPrice: null,
      color: 'gray',
      features: [
        { text: 'Custom Coverage', included: true },
        { text: 'Unlimited Access', included: true },
        { text: 'Custom Credits', included: true },
        { text: 'Custom Historical Data Period', included: true },
        { text: 'Unlimited Shipment Records View', included: true },
        { text: 'Custom Contact Info Credits', included: true },
        { text: 'Unlimited User Accounts', included: true },
        { text: 'Dedicated Success Manager', included: true },
        { text: '24/7 Premium Support', included: true },
        { text: 'White-Label Solutions', included: true },
        { text: 'On-Premise Deployment Option', included: true },
        { text: 'Custom Data Fields & Integration', included: true },
        { text: 'Advanced API Access', included: true },
        { text: 'Bespoke Training Programs', included: true },
        { text: 'Custom Report Templates', included: true },
        { text: 'Data Enrichment Services', included: true },
        { text: 'Volume-Based Pricing', included: true },
        { text: 'Priority Feature Development', included: true },
        { text: 'Multi-Region Support', included: true },
      ]
    }
  ]

  const getCurrentPrice = (plan: typeof plans[0]) => {
    if (!plan.monthlyPrice) return 'Custom'
    const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice
    return `$${price.toLocaleString()}`
  }

  return (
    <main className="w-full">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Choose the Perfect Plan for Your Business</h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Flexible pricing options for businesses of all sizes. Start with a 7-day free trial, no credit card required.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-lg font-medium ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="relative inline-flex h-8 w-16 items-center rounded-full bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  billingCycle === 'annual' ? 'translate-x-9' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-lg font-medium ${billingCycle === 'annual' ? 'text-gray-900' : 'text-gray-500'}`}>
              Yearly
            </span>
            <span className="ml-2 inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
              Save 20%
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, index) => {
              const currentPrice = getCurrentPrice(plan)
              
              return (
                <div 
                  key={index} 
                  className={`bg-white rounded-xl border overflow-hidden transition-all hover:shadow-xl ${
                    plan.popular ? 'border-blue-500 shadow-lg ring-2 ring-blue-500' : 'border-gray-200 shadow-md'
                  }`}
                >
                  <div className="p-6">
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      {plan.badge && (
                        <span className="inline-block bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-6 min-h-[60px]">{plan.description}</p>
                    
                    <div className="mb-6">
                      <div className="flex items-baseline justify-center mb-1">
                        <span className="text-4xl font-bold text-gray-900">{currentPrice}</span>
                        {plan.monthlyPrice && (
                          <span className="text-gray-500 ml-2 text-lg">/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      <a 
                        href="https://dashboard.exportgenius.in/sign-up" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block w-full py-2.5 px-6 rounded-lg font-semibold text-center transition text-sm ${
                          plan.popular 
                            ? 'bg-blue-600 text-white hover:bg-blue-700' 
                            : 'bg-gray-800 text-white hover:bg-gray-900'
                        }`}
                      >
                        {currentPrice === 'Custom' ? 'Contact Sales' : 'Buy Now'}
                      </a>
                      <a 
                        href="https://dashboard.exportgenius.in/sign-up" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full py-2.5 px-6 rounded-lg font-semibold text-center border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 transition text-sm"
                      >
                        Try for Free
                      </a>
                    </div>

                    <div className="space-y-2.5 pt-6 border-t border-gray-100">
                      {plan.features.slice(0, 8).map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-xs text-gray-700 leading-relaxed">{feature.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Detailed Pricing Overview</h2>
            <p className="text-lg text-gray-600">Compare all features and choose the perfect plan for your Mexico trade data needs</p>
          </div>

          <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50 border-b-2 border-gray-200">
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900 w-1/5"></th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-900 w-1/5">Starter</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-blue-600 w-1/5 bg-blue-50">Essential</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-900 w-1/5">Expert</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-900 w-1/5">Customized Plan</th>
                </tr>
              </thead>
              <tbody>
                {/* Price Section */}
                <tr className="bg-gray-100 border-t border-gray-200">
                  <td colSpan={5} className="px-6 py-3 text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Price
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm font-medium text-gray-700">Monthly Price</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">$250</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">$500</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">$1200</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Custom</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm font-medium text-gray-700">Annual Price</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 font-semibold">$1400</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 font-semibold bg-blue-50/50">$4000</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 font-semibold">$9000</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 font-semibold">Custom</td>
                </tr>

                {/* Data Coverage */}
                <tr className="bg-gray-100 border-t border-gray-200">
                  <td colSpan={5} className="px-6 py-3 text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Data Coverage
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Countries Covered<br/><span className="text-xs text-gray-500">Mexico, USA, China, and more</span></td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">11 Countries</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">31 Countries</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">62 Countries</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Custom Coverage</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Historical Data Access</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Jan 2020 Onwards</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">Jan 2019 Onwards</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Jan 2010 Onwards</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Custom Period</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Data Update Frequency</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">30 Days</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">30 Days</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">30 Days</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Real-time</td>
                </tr>

                {/* Search & Analytics */}
                <tr className="bg-gray-100 border-t border-gray-200">
                  <td colSpan={5} className="px-6 py-3 text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Search & Analytics
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Advanced Searches</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">500 Per Month</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">Unlimited</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Unlimited</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Unlimited</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Shipment Records View</td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Visualize & Charts</td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Company Profile View</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Unlimited</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">Unlimited</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Unlimited</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Unlimited</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Trade Relationship Analysis</td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Market Trend Analysis</td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Competitor Intelligence</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>

                {/* Data Export & Downloads */}
                <tr className="bg-gray-100 border-t border-gray-200">
                  <td colSpan={5} className="px-6 py-3 text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Data Export & Downloads
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Trade Data Excel Download</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">360,000 Points</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">1,080,000 Points</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">2,400,000 Points</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Custom Points</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Contact Information Points<br/><span className="text-xs text-gray-500">Email and Phone Number</span></td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">5,000 Points</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">10,000 Points</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">30,000 Points</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Custom Points</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Add to Favourite Shipments</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Unlimited</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">Unlimited</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Unlimited</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Unlimited</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Roll Over Points to Next Year</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Export Formats</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">CSV, Excel</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">CSV, Excel, PDF</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">CSV, Excel, PDF, API</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">All Formats</td>
                </tr>

                {/* Account & Users */}
                <tr className="bg-gray-100 border-t border-gray-200">
                  <td colSpan={5} className="px-6 py-3 text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Account & Users
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">User License</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">1 User</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">5 Users</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">10 Users</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Unlimited</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Account Validity</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">1 Year</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">1 Year</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">1 Year</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Flexible</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Multi-User Management</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>

                {/* Support & Services */}
                <tr className="bg-gray-100 border-t border-gray-200">
                  <td colSpan={5} className="px-6 py-3 text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Support & Services
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Customer Support</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Email</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">Email, Chat & Phone</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Priority 24/7</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Dedicated Manager</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Dedicated Account Manager</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Training & Onboarding</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Self-Service</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900 bg-blue-50/50">Basic Training</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Full Training</td>
                  <td className="px-6 py-3 text-center text-sm text-gray-900">Custom Training</td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">SLA Guarantees</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>

                {/* Advanced Features */}
                <tr className="bg-gray-100 border-t border-gray-200">
                  <td colSpan={5} className="px-6 py-3 text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Advanced Features
                  </td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">API Access</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Custom Reports & Dashboards</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">White-Label Solutions</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">On-Premise Deployment</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-700">Custom Integrations</td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center bg-blue-50/50"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><X className="w-5 h-5 text-gray-300 mx-auto" /></td>
                  <td className="px-6 py-3 text-center"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="text-center mt-8">
            <p className="text-sm text-gray-600 mb-4">All plans include unlimited shipment record views, visualizations, and charts.</p>
            <p className="text-sm text-gray-600">
              Need a custom solution? <a href="/schedule-demo" className="text-blue-600 hover:text-blue-700 font-semibold">Contact our sales team</a>
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-hidden">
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
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              Why Choose Us
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Why Choose Our Platform?
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Industry-leading features and support</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-blue-100 rounded-3xl p-8 text-center hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mx-auto mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-indigo-600 transition-all">
                  99.9% Data Accuracy
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Verified and updated trade data from official customs sources
                </p>
              </div>
              
              {/* Sparkle effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </div>
            
            <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-indigo-100 rounded-3xl p-8 text-center hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500 to-indigo-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl mx-auto mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-indigo-600 group-hover:to-purple-600 transition-all">
                  Real-Time Updates
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Access the latest shipment data as soon as it becomes available
                </p>
              </div>
              
              {/* Sparkle effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-indigo-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </div>
            
            <div className="group relative bg-white/90 backdrop-blur-sm border-2 border-purple-100 rounded-3xl p-8 text-center hover:border-purple-300 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-[1.05] hover:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500 to-purple-600 opacity-5 rounded-bl-full group-hover:opacity-10 transition-opacity"></div>
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl mx-auto mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-600 group-hover:to-blue-600 transition-all">
                  24/7 Support
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Expert support team available around the clock to help you
                </p>
              </div>
              
              {/* Sparkle effect */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-indigo-50 via-white to-blue-50 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'linear-gradient(to right, #6366F1 1px, transparent 1px), linear-gradient(to bottom, #6366F1 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}></div>
          
          {/* Blur Circles */}
          <div className="absolute top-20 right-20 w-[400px] h-[400px] bg-indigo-200 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{animationDuration: '4s'}}></div>
          <div className="absolute bottom-20 left-20 w-[400px] h-[400px] bg-blue-200 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{animationDuration: '5s', animationDelay: '1s'}}></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-indigo-100 border border-blue-200 text-blue-700 px-6 py-3 rounded-full text-sm font-semibold mb-6 shadow-lg">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"/>
              </svg>
              Got Questions?
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Frequently Asked Questions
              </span>
            </h2>
            <p className="text-xl text-gray-600">Find answers to common questions about our pricing and plans</p>
          </div>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="bg-white/90 backdrop-blur-sm border-2 border-blue-100 rounded-2xl overflow-hidden shadow-lg hover:border-blue-300 hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-left font-bold text-gray-900 px-8 py-6 hover:text-blue-600 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/>
                      <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span>What payment methods do you accept?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6 text-gray-600 leading-relaxed">
                We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and wire transfers for enterprise plans. All payments are processed securely through our payment partners.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white/90 backdrop-blur-sm border-2 border-indigo-100 rounded-2xl overflow-hidden shadow-lg hover:border-indigo-300 hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-left font-bold text-gray-900 px-8 py-6 hover:text-indigo-600 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span>Can I upgrade or downgrade my plan?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6 text-gray-600 leading-relaxed">
                Yes, you can upgrade or downgrade your plan at any time. When upgrading, you'll get immediate access to new features. For downgrades, changes take effect at the start of your next billing cycle.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white/90 backdrop-blur-sm border-2 border-purple-100 rounded-2xl overflow-hidden shadow-lg hover:border-purple-300 hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-left font-bold text-gray-900 px-8 py-6 hover:text-purple-600 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span>Is there a free trial available?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6 text-gray-600 leading-relaxed">
                Yes! We offer a 7-day free trial for all our plans. No credit card required to start. You can explore all features and decide which plan works best for your business.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white/90 backdrop-blur-sm border-2 border-blue-100 rounded-2xl overflow-hidden shadow-lg hover:border-blue-300 hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-left font-bold text-gray-900 px-8 py-6 hover:text-blue-600 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span>What happens when I reach my download limit?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6 text-gray-600 leading-relaxed">
                When you approach your download credit limit, we'll notify you via email. You can either upgrade to a higher plan or purchase additional credits. Your search access won't be interrupted.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-white/90 backdrop-blur-sm border-2 border-indigo-100 rounded-2xl overflow-hidden shadow-lg hover:border-indigo-300 hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-left font-bold text-gray-900 px-8 py-6 hover:text-indigo-600 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span>Do you offer discounts for annual subscriptions?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6 text-gray-600 leading-relaxed">
                Yes! Annual subscriptions come with 20% savings compared to monthly billing. You'll see the exact savings when you toggle between monthly and annual pricing above.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-white/90 backdrop-blur-sm border-2 border-purple-100 rounded-2xl overflow-hidden shadow-lg hover:border-purple-300 hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-left font-bold text-gray-900 px-8 py-6 hover:text-purple-600 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                    </svg>
                  </div>
                  <span>Can I cancel my subscription anytime?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-8 pb-6 text-gray-600 leading-relaxed">
                Absolutely. You can cancel your subscription at any time from your account dashboard. You'll continue to have access until the end of your current billing period. No cancellation fees apply.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <AIOverview />

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8">
            Join thousands of businesses making data-driven decisions with our platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://dashboard.exportgenius.in/sign-up"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition inline-block"
            >
              Start Free Trial
            </a>
            <a 
              href="/schedule-demo"
              className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-800 transition border-2 border-white inline-block"
            >
              Schedule Demo
            </a>
          </div>
        </div>
      </section>



      <Footer />
    </main>
  )
}
