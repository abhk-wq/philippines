export default function Testimonials() {
  const testimonials = [
    {
      quote: 'The Mexico trade data platform has been instrumental in identifying new suppliers and expanding our import operations. The data quality is exceptional.',
      author: 'Rajesh Kumar',
      role: 'Import Manager',
      company: 'Global Traders Inc.'
    },
    {
      quote: 'We use this platform to track competitor activity and market trends. It has given us a significant competitive advantage in the Mexico market.',
      author: 'Maria Garcia',
      role: 'Business Analyst',
      company: 'International Trade Corp'
    },
    {
      quote: 'The support team is incredibly responsive and knowledgeable. They help us extract maximum value from the trade data to grow our business.',
      author: 'Ahmed Hassan',
      role: 'Export Manager',
      company: 'Trade Solutions Ltd'
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{testimonial.quote}"</p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-gray-900">{testimonial.author}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
                <p className="text-sm text-blue-600 font-semibold">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
