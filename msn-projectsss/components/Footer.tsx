
import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';
import BrandLogo from './BrandLogo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <BrandLogo size={48} />
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-black tracking-tight uppercase">MSN PROJECTSSS</span>
                <span className="text-[9px] text-[#fdb813] font-bold uppercase tracking-widest">
                  by MansInnovion
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 italic font-bold">
              "{CONTACT_INFO.tagline}"
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Academic support initiative dedicated to empowering students with practical, industry-relevant project solutions.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-wider text-[#fdb813]">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'IEEE Services', 'Register', 'Contact', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                    className="text-slate-400 hover:text-[#fdb813] transition-colors text-sm font-medium"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-wider text-[#fdb813]">Our Expertise</h3>
            <ul className="space-y-4">
              {['Hardware Projects', 'Software Projects', 'Simulation Projects', 'IEEE Papers', 'Plagiarism Reduction'].map((item) => (
                <li key={item} className="text-slate-400 text-sm flex items-center gap-2">
                  <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6 text-sm uppercase tracking-wider text-[#fdb813]">Get in Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-[#fdb813] text-xs mt-1">📞</span>
                <div className="text-slate-400 text-sm font-bold">
                  {CONTACT_INFO.phones.map(p => (
                    <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="block hover:text-white transition-colors">{p}</a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#fdb813] text-xs">✉️</span>
                <p className="text-slate-400 text-sm hover:text-white transition-colors font-bold">{CONTACT_INFO.email}</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#fdb813] text-xs mt-1">📍</span>
                <div className="space-y-4">
                  {CONTACT_INFO.locations.map((loc, idx) => (
                    <div key={idx}>
                      <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">{loc.label}</p>
                      <a 
                        href={loc.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-slate-400 text-xs hover:text-white transition-colors font-bold leading-snug block"
                      >
                        {loc.address}
                      </a>
                    </div>
                  ))}
                  <p className="text-slate-500 text-[10px] mt-2 uppercase tracking-widest font-black">Serving Students India-Wide</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-[10px] text-center md:text-left uppercase tracking-widest font-bold">
            &copy; 2025 MSN PROJECTSSS. A unit of {CONTACT_INFO.company}
          </p>
          <div className="flex items-center gap-3">
            <p className="text-[#fdb813] text-[10px] font-black uppercase tracking-widest">
              {CONTACT_INFO.tagline}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
