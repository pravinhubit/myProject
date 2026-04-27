import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-maroon-800 to-maroon-900 text-white">
      {/* Newsletter */}
      <div className="border-b border-maroon-700/50">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-saffron-600/20 to-gold-500/20 rounded-2xl p-8 border border-saffron-500/20">
            <div>
              <h3 className="font-playfair text-2xl font-bold mb-1">
                🪔 Stay Blessed, Stay Updated
              </h3>
              <p className="text-saffron-200/70 text-sm">
                Subscribe for puja guides, festival reminders, and exclusive offers
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-saffron-200/40 focus:outline-none focus:border-saffron-400 flex-1 md:w-64 text-sm"
              />
              <button className="bg-gradient-to-r from-saffron-500 to-saffron-600 text-white px-6 py-3 rounded-full font-semibold hover:from-saffron-600 hover:to-saffron-700 transition-all shadow-lg whitespace-nowrap text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🪔</span>
              <div>
                <h4 className="font-playfair text-xl font-bold">मंगलम् पूजा पसल</h4>
                <p className="text-xs text-saffron-200/50">Sacred Items & Supplies</p>
              </div>
            </div>
            <p className="text-sm text-saffron-100/50 leading-relaxed mb-4">
              Your trusted destination for authentic puja items, spiritual accessories,
              and sacred supplies since 2020.
            </p>
            <div className="flex gap-3">
              {["📘", "📸", "🐦", "📺"].map((icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-sm"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-semibold text-gold-300 mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h5>
            <ul className="space-y-2.5 text-sm text-saffron-100/60">
              {["All Products", "Puja Essentials", "Incense & Dhoop", "Brass Items", "Festival Specials", "Gift Hampers"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-saffron-300 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h5 className="font-semibold text-gold-300 mb-4 text-sm uppercase tracking-wider">
              Customer Service
            </h5>
            <ul className="space-y-2.5 text-sm text-saffron-100/60">
              {["My Account", "Order Tracking", "Shipping Policy", "Returns & Refunds", "FAQs", "Privacy Policy"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-saffron-300 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-semibold text-gold-300 mb-4 text-sm uppercase tracking-wider">
              Contact Us
            </h5>
            <ul className="space-y-3 text-sm text-saffron-100/60">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-saffron-400 shrink-0" />
                <span>Kathmandu, Nepal - 44600</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-saffron-400 shrink-0" />
                <span>+977-9841234567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-saffron-400 shrink-0" />
                <span>info@mangalam-puja-shop.com</span>
              </li>
            </ul>
            <div className="mt-5 space-y-2">
              <p className="text-xs text-saffron-100/40">Accepted Payments</p>
              <div className="flex gap-2 text-lg">
                <span className="bg-white/10 px-3 py-1 rounded text-xs">💳 Khalti</span>
                <span className="bg-white/10 px-3 py-1 rounded text-xs">📱 eSewa</span>
                <span className="bg-white/10 px-3 py-1 rounded text-xs">🏦 COD</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-maroon-700/50">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-saffron-100/40">
          <p>© 2025 मंगलम् पूजा पसल. All rights reserved. Made with 🕉️ in Nepal.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-saffron-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-saffron-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-saffron-300 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

