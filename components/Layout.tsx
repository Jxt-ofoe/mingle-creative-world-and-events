
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const NavLink: React.FC<{ to: string; children: React.ReactNode; onClick?: () => void }> = ({ to, children, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      onClick={onClick}
      className={`px-4 py-2 font-medium transition-colors ${isActive ? 'text-brand-pink' : 'text-gray-600 hover:text-brand-purple'}`}
    >
      {children}
    </Link>
  );
};

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-purple rounded-lg flex items-center justify-center group-hover:bg-brand-pink transition-colors">
            <span className="text-white font-bold text-xl">M</span>
          </div>
          <span className="font-serif text-xl font-bold tracking-tight hidden md:block">
            Mingle <span className="text-brand-pink">Creative</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/portfolio">Portfolio</NavLink>
          <Link to="/contact" className="ml-4 bg-brand-purple text-white px-6 py-2.5 rounded-full font-semibold hover:bg-brand-pink transition-all transform hover:scale-105">
            Book Now
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-dark" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b animate-fade-in shadow-xl">
          <div className="flex flex-col p-6 space-y-4">
            <NavLink to="/" onClick={() => setIsOpen(false)}>Home</NavLink>
            <NavLink to="/about" onClick={() => setIsOpen(false)}>About</NavLink>
            <NavLink to="/services" onClick={() => setIsOpen(false)}>Services</NavLink>
            <NavLink to="/portfolio" onClick={() => setIsOpen(false)}>Portfolio</NavLink>
            <NavLink to="/contact" onClick={() => setIsOpen(false)}>Contact</NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-serif text-2xl font-bold mb-6">Mingle Creative</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              We plan, coordinate, and support events that leave lasting impressions. From corporate launches to dream weddings.
            </p>
            <div className="flex items-center gap-2 text-brand-pink">
              <Star className="fill-current" size={18} />
              <span className="font-bold">{BUSINESS_INFO.rating}</span>
              <span className="text-gray-400">({BUSINESS_INFO.reviewsCount} Reviews)</span>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/about" className="hover:text-brand-pink transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-pink transition-colors">Our Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-brand-pink transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-brand-pink transition-colors">Booking</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-brand-pink">📍</span>
                {BUSINESS_INFO.address}
              </li>
              <li className="flex items-center gap-3">
                <span className="text-brand-pink">📞</span>
                {BUSINESS_INFO.phone}
              </li>
              <li className="flex items-center gap-3">
                <span className="text-brand-pink">⏰</span>
                {BUSINESS_INFO.hours}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4">Subscribe for event tips and creative ideas.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-gray-800 border-none rounded-l-lg px-4 py-2 w-full focus:ring-1 focus:ring-brand-pink outline-none"
              />
              <button className="bg-brand-purple px-4 py-2 rounded-r-lg hover:bg-brand-pink transition-colors">
                Go
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Mingle Creative World and Events. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const FloatingActionButtons: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a 
        href={`https://wa.me/${BUSINESS_INFO.phone.replace(/\s+/g, '')}`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center"
        aria-label="WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
      <a 
        href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
        className="bg-brand-purple text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center"
        aria-label="Call Now"
      >
        <Phone size={24} />
      </a>
    </div>
  );
};
