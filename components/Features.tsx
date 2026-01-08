export default function Features() {
  const features = [
    {
      title: 'Real-Time Data Updates',
      description: 'Get the latest Mexico trade data updated continuously throughout the day.',
      icon: '⚡'
    },
    {
      title: 'Advanced Search Filters',
      description: 'Search by importer, exporter, HS code, product, country, and more.',
      icon: '🔍'
    },
    {
      title: 'Verified & Authentic',
      description: '100% verified customs data from official Mexico trade sources.',
      icon: '✓'
    },
    {
      title: 'Market Analytics',
      description: 'Deep insights into market trends, pricing, and trade patterns.',
      icon: '📊'
    },
    {
      title: 'Easy Export',
      description: 'Download data in Excel or access via our powerful API.',
      icon: '📥'
    },
    {
      title: '24/7 Support',
      description: 'Our expert team is available around the clock to assist you.',
      icon: '💬'
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Blur Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=2065&auto=format&fit=crop"
          alt="Mexico Trade Background"
          className="w-full h-full object-cover blur-sm opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/90 via-white/90 to-white/95 backdrop-blur-sm"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
          Powerful Platform Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-lg border border-gray-200 bg-white/90 backdrop-blur-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
