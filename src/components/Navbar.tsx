import { useState, useEffect } from 'react';
import { Menu, X, Droplet, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isSolid = scrolled || !isHome;

  const serviceLinks = [
    { name: 'Emergency Pipe & Leak Repair', href: '/services/emergency-repair' },
    { name: 'Drain Cleaning & Clog Removal', href: '/services/drain-cleaning' },
    { name: 'Water Heater Installation & Repair', href: '/services/water-heater' },
    { name: 'Fixture Upgrades', href: '/services/fixture-upgrades' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isSolid ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/">
              <motion.div
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                className="flex items-center gap-2"
              >
                <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white">
                  <Droplet className="w-6 h-6" />
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-red-500"
                    animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                <span className={`font-bold text-xl tracking-tight ${isSolid ? 'text-blue-900' : 'text-white'}`}>
                  Downs Plumbing Services
                </span>
              </motion.div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`font-medium hover:text-red-500 transition-colors ${isSolid ? 'text-gray-700' : 'text-white'}`}>
              Home
            </Link>
            <Link to="/about" className={`font-medium hover:text-red-500 transition-colors ${isSolid ? 'text-gray-700' : 'text-white'}`}>
              About Us
            </Link>
            
            <div className="relative group">
              <button className={`flex items-center gap-1 font-medium hover:text-red-500 transition-colors ${isSolid ? 'text-gray-700' : 'text-white'}`}>
                Services <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left scale-95 group-hover:scale-100">
                <div className="py-2">
                  {serviceLinks.map(link => (
                    <Link
                      key={link.name}
                      to={link.href}
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/contact" className={`font-medium hover:text-red-500 transition-colors ${isSolid ? 'text-gray-700' : 'text-white'}`}>
              Contact Us
            </Link>

            <a
              href="/#quote"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold transition-all shadow-lg hover:shadow-blue-500/30"
            >
              Get a Quote
            </a>
            <a
              href="tel:662-466-0287"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold transition-all shadow-lg hover:shadow-red-500/30"
            >
              662-466-0287
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:flex hidden lg:hidden items-center">
            <a
              href="tel:662-466-0287"
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full font-semibold transition-all shadow-lg hover:shadow-red-500/30 mr-4"
            >
              Call Now
            </a>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${isSolid ? 'text-blue-900' : 'text-white'} hover:text-red-500`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-xl absolute w-full overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
              >
                About Us
              </Link>
              
              <div>
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
                >
                  Services
                  <ChevronDown className={`w-5 h-5 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-gray-50 overflow-hidden"
                    >
                      {serviceLinks.map(link => (
                        <Link
                          key={link.name}
                          to={link.href}
                          onClick={() => setIsOpen(false)}
                          className="block px-6 py-2 text-sm font-medium text-gray-600 hover:text-blue-600"
                        >
                          {link.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50"
              >
                Contact Us
              </Link>
              
              <a
                href="/#quote"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-bold text-blue-600 hover:bg-gray-50"
              >
                Get a Quote
              </a>
              <a
                href="tel:662-466-0287"
                className="block px-3 py-2 text-base font-bold text-red-600 hover:bg-gray-50"
              >
                Call: 662-466-0287
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
