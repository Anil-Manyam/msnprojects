
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { SEO_DATA, ASSETS } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="bg-white">
      <SEO meta={SEO_DATA.services} />
      
      {/* Header */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src={ASSETS.IMAGES.SERVICE_PROCESS_BG} 
            alt="Engineering" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter">Our Services</h1>
          <p className="text-slate-400 text-xl max-w-3xl leading-relaxed font-medium">
            From final year projects across all domains to specialized research support and career guidance.
          </p>
        </div>
      </section>

      {/* Main Focus */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <h2 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight">Final Year Project Solutions</h2>
            <div className="flex items-center gap-2 mb-8">
              <span className="h-1 w-20 bg-orange-500 rounded-full"></span>
              <span className="text-orange-600 font-bold text-sm uppercase tracking-widest">Primary Focus</span>
            </div>
            <p className="text-slate-600 text-lg max-w-4xl mb-12 font-medium">
              Our core expertise lies in delivering end-to-end Final Year Project solutions for students across all academic domains. We guide you from idea selection to final submission, ensuring clarity, quality, and confidence.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Hardware */}
              <div className="bg-slate-50 rounded-3xl border border-slate-100 hover:shadow-xl transition-all overflow-hidden group">
                <div className="h-40 overflow-hidden">
                  <img 
                    src={ASSETS.IMAGES.SERVICE_HARDWARE} 
                    alt="Hardware" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <div className="p-8">
                  <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 -mt-14 relative z-10 border-4 border-slate-50">
                    <svg className="w-7 h-7 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2-2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">Hardware Projects</h3>
                  <p className="text-slate-600 mb-6 text-sm">Embedded systems, IoT-based solutions, sensor-based applications, electronics & electrical projects.</p>
                </div>
              </div>

              {/* Software */}
              <div className="bg-slate-50 rounded-3xl border border-slate-100 hover:shadow-xl transition-all overflow-hidden group">
                <div className="h-40 overflow-hidden">
                  <img 
                    src={ASSETS.IMAGES.SERVICE_SOFTWARE} 
                    alt="Software" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <div className="p-8">
                  <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 -mt-14 relative z-10 border-4 border-slate-50">
                    <svg className="w-7 h-7 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">Software Projects</h3>
                  <p className="text-slate-600 mb-6 text-sm">Web applications, Python, Java, AI/ML, Data Science, Cloud-based systems, mobile applications.</p>
                </div>
              </div>

              {/* Simulation */}
              <div className="bg-slate-50 rounded-3xl border border-slate-100 hover:shadow-xl transition-all overflow-hidden group">
                <div className="h-40 overflow-hidden">
                  <img 
                    src={ASSETS.IMAGES.SERVICE_SIMULATION} 
                    alt="Simulation" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <div className="p-8">
                  <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6 -mt-14 relative z-10 border-4 border-slate-50">
                    <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">Simulation Projects</h3>
                  <p className="text-slate-600 mb-6 text-sm">MATLAB, Simulink, NS2/NS3, Proteus, Multisim, ETAP, Ansys, and professional design tools.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
