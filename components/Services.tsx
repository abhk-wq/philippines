export default function Services() {
  const services = [
    {
      title: 'Mexico Import Data',
      description: 'Detailed customs records of shipments entering Mexico',
      features: ['Importer details', 'Product info', 'Shipment values', 'Origin countries'],
      icon: '📥',
      href: '/import-data'
    },
    {
      title: 'Mexico Export Data',
      description: 'Comprehensive export records from Mexican ports',
      features: ['Exporter profiles', 'Buyer information', 'Trade volumes', 'Destinations'],
      icon: '📤',
      href: '/export-data'
    },
    {
      title: 'Market Intelligence',
      description: 'Deep insights into Mexico trade trends and patterns',
      features: ['Trade analysis', 'Price trends', 'Competitor data', 'Industry reports'],
      icon: '📊',
      href: '#'
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
          What We Offer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-blue-600 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Includes:</h4>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-gray-600 flex gap-2">
                      <span className="text-blue-600">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href={service.href} className="text-blue-600 font-semibold hover:text-blue-700">
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
