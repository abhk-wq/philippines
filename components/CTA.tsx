export default function CTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Access Philippines Trade Intelligence?
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          Join thousands of businesses using our platform to make smarter trade decisions. Start your free trial today.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
         <a href="https://dashboard.exportgenius.in/sign-up" target="_blank"> <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition">
            Start Free Trial
          </button></a>
        <a href="/schedule-demo" target="_blank">  <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition">
            Schedule Demo
          </button></a>
        </div>
        <p className="text-blue-200 mt-6">
          No credit card required • Full access to all features • 14 days free
        </p>
      </div>
    </section>
  )
}
