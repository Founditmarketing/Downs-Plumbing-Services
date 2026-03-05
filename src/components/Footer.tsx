import { Droplet, MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t-4 border-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <Droplet className="w-8 h-8 text-blue-500" />
              <span className="font-bold text-2xl tracking-tight">Downs Plumbing Services</span>
            </div>
            <p className="text-gray-400 max-w-xs">
              Modern plumbing solutions with 6 years of trusted experience in Carrolton, MS.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-bold text-lg uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-red-500 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-red-500 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition-colors">Services</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-bold text-lg uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-red-500" />
                <a href="tel:662-466-0287" className="hover:text-white transition-colors">662-466-0287</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-red-500" />
                <a href="mailto:jonathandowns202@icloud.com" className="hover:text-white transition-colors">jonathandowns202@icloud.com</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-500 mt-1" />
                <span>2494 Enon Rd<br/>Carrolton, MS 38917</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Downs Plumbing Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
