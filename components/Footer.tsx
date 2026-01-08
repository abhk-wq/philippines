export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h5 className="font-bold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="/" className="hover:text-white transition">Home</a></li>
              <li><a href="about-us" className="hover:text-white transition">About Us</a></li>
              <li><a href="/schedule-demo" className="hover:text-white transition">Contact Us</a></li>
              <li><a href="/pricing" className="hover:text-white transition">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4">Data Services</h5>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="/import" className="hover:text-white transition">Philippine Import Data</a></li>
              <li><a href="/export" className="hover:text-white transition">Philippine Export Data</a></li>
              <li><a href="/company-profile" className="hover:text-white transition">Company Profile</a></li>
              <li><a href="api-access" className="hover:text-white transition">API Access</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4">Legal</h5>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="/privacy-policy" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="/terms-and-conditions" className="hover:text-white transition">Terms of Service</a></li>
              
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4">Contact</h5>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li><a href="mailto:info@exportgenius.in" className="hover:text-white transition">info@exportgenius.in</a></li>
              <li><a href="tel:+918003800357" className="hover:text-white transition">+91 8003 8003 57</a></li>
              <li>India</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p className="flex gap-4 justify-center mb-4">
            <a href="https://www.linkedin.com/company/export-genius"  target="_blank" className="hover:text-white transition">LinkedIn</a>
            <a href="https://twitter.com/exportgenius" target="_blank"  className="hover:text-white transition">Twitter</a>
            <a href="https://www.facebook.com/exportgenius" target="_blank" className="hover:text-white transition">Facebook</a>
          </p>
          <p>© 2024 Philippine Trade Data. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
