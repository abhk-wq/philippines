export default function Clients() {
  const clients = [
    'Mexican Importers',
    'Export Companies',
    'Trade Agencies',
    'Logistics Partners',
    'Customs Brokers',
    'Freight Forwarders'
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Trusted by Leading Trade Partners
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {clients.map((client, index) => (
            <div 
              key={index}
              className="flex items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                <div className="w-8 h-8 bg-blue-600 rounded"></div>
              </div>
              <span className="text-sm text-gray-700 font-medium text-center mt-2">{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
