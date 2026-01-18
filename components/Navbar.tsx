
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';
import BrandLogo from './BrandLogo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'IEEE Services', path: '/ieee' },
    { name: 'Register', path: '/register' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <BrandLogo size={56} />
              <div className="flex flex-col justify-center">
                <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tighter leading-none">
                  MSN <span className="text-[#fdb813]">PROJECTSSS</span>
                </span>
                <span className="text-[10px] text-[#e31e24] font-extrabold uppercase tracking-[0.2em] mt-1 leading-none">
                  by MansInnovion
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-bold uppercase tracking-widest transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-[#fdb813]'
                    : 'text-slate-600 hover:text-[#fdb813]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/register"
              className="bg-[#fdb813] text-white px-6 py-2.5 rounded-xl text-sm font-black hover:bg-[#e31e24] transition-all shadow-xl shadow-orange-100 uppercase tracking-widest"
            >
              Register
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-[#fdb813] focus:outline-none"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-inner">
          <div className="px-4 pt-4 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-4 rounded-xl text-base font-black uppercase tracking-widest ${
                  isActive(link.path)
                    ? 'bg-orange-50 text-[#fdb813]'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-[#fdb813] text-white py-5 mt-6 rounded-xl font-black uppercase tracking-[0.2em] shadow-lg"
            >
              Register Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;