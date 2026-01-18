
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { SEO_DATA, ASSETS } from '../constants';

const IEEE: React.FC = () => {
  return (
    <div className="bg-white">
      <SEO meta={SEO_DATA.ieee} />
      
      {/* Hero */}
      <section className="bg-blue-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img 
            src={ASSETS.IMAGES.IEEE_HERO} 
            alt="Research" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="absolute inset-0 bg-blue-900/40 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter">IEEE & Research Support</h1>
            <p className="text-xl text-blue-50 font-bold leading-relaxed mb-8">
              Professional assistance for research-oriented academic work, following ethical and publication standards.
            </p>
          </div>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-black mb-8 text-slate-900 uppercase tracking-tight">🔬 Research Support Services</h2>
              <p className="text-slate-600 text-lg mb-10 leading-relaxed font-medium">
                At MSN PROJECTSSS, we provide ethical, high-quality IEEE paper and research support for students, scholars, and professionals. Our services strictly follow IEEE standards, ensuring originality and acceptance readiness.
              </p>
            </div>

            <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 self-start shadow-xl relative overflow-hidden">
               <div className="absolute inset-0 opacity-5 -z-10">
                 <img 
                   src={ASSETS.IMAGES.IEEE_DETAILS} 
                   alt="Book" 
                   className="w-full h-full object-cover" 
                 />
               </div>
               <h3 className="text-2xl font-black mb-8 text-slate-900 uppercase tracking-tighter">Full IEEE Paper Package</h3>
               <p className="text-slate-600 mb-8 font-medium italic">For students who need complete assistance from scratch, including research design and publication formatting.</p>
               
               <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
                 <div className="pt-6 border-t border-slate-100 flex items-center justify-center">
                    <Link to="/register" className="w-full text-center px-6 py-4 bg-slate-900 text-white font-black rounded-xl hover:bg-[#e31e24] transition-colors uppercase tracking-widest text-xs">Get Started Now</Link>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src={ASSETS.IMAGES.IEEE_CTA_BG} 
            alt="Collaborate" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 text-white">
          <h2 className="text-3xl font-black mb-8 uppercase tracking-tighter">Ready to publish your research?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
             <Link to="/register" className="w-full sm:w-auto px-10 py-5 bg-blue-600 text-white font-black rounded-xl shadow-xl shadow-blue-900/40 uppercase tracking-widest">Register Service</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IEEE;
