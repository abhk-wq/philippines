import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Trade Data - Philippines Import Export Intelligence',
  description: 'Access comprehensive Philippines trade data including import data and export data with detailed customs records.',
}

export default function DataPage() {
  const dataServices = [
    {
      title: 'Import Data',
      description: 'Access detailed customs records of shipments entering Philippines, including importers, products, quantities, and values.',
      features: [
        'Complete shipment details',
        'Importer information',
        'Pricing data',
        'Origin countries',
        'Product classification',
        'Port information'
      ],
      href: '/import-data',
      icon: '📥'
    },
    {
      title: 'Export Data',
      description: 'Track shipments departing from Philippines with comprehensive details on exporters, products, quantities, and values.',
      features: [
        'Exporter information',
        'Buyer details',
        'Trade volume',
        'Destination countries',
        'Pricing information',
        'Custom classification'
      ],
      href: '/export-data',
      icon: '📤'
    }
  ]

  return (
    <main className="w-full">
      <Header />
      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Trade Data Services</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Comprehensive Philippines import and export data with verified customs records, detailed shipment information, and market intelligence.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Data Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {dataServices.map((service, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition">
                <div className="p-8">
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <h4 className="font-bold text-gray-900 mb-4">Includes:</h4>
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex gap-3 text-gray-600">
                        <span className="text-blue-600 font-bold">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link 
                    href={service.href}
                    className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Data Coverage</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">70M+</div>
              <p className="text-gray-600">Shipment Records</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">190+</div>
              <p className="text-gray-600">Countries Covered</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">Real-time</div>
              <p className="text-gray-600">Data Updates</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
              <p className="text-gray-600">Verified Data</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to Access Our Data?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Start your free trial today and gain access to comprehensive Philippines trade data.
          </p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Start Free Trial
          </button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
