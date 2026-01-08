export default function WhyChooseUs() {
  const reasons = [
    {
      title: 'Verified Data',
      description: '100% authentic customs data from official sources',
      icon: '✓'
    },
    {
      title: 'Real-Time Updates',
      description: 'Get latest trade data with continuous updates',
      icon: '⚡'
    },
    {
      title: 'Easy Search',
      description: 'Advanced filters and search capabilities',
      icon: '🔍'
    },
    {
      title: 'Expert Support',
      description: '24/7 customer support from trade specialists',
      icon: '👨‍💼'
    },
    {
      title: 'Competitive Price',
      description: 'Best value pricing for comprehensive data access',
      icon: '💰'
    },
    {
      title: 'Global Coverage',
      description: 'Data covering 190+ countries worldwide',
      icon: '🌍'
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
          Why Choose Our Platform?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="p-8 rounded-lg border border-gray-200 hover:shadow-lg transition">
              <div className="text-4xl mb-4">{reason.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{reason.title}</h3>
              <p className="text-gray-600">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
