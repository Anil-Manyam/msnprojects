
import React, { useState } from 'react';
import SEO from '../components/SEO';
import { SEO_DATA, CONTACT_INFO } from '../constants';

const Register: React.FC = () => {
  const [isFormLoading, setIsFormLoading] = useState(true);

  return (
    <div className="bg-slate-50 py-16 md:py-24">
      {/* Fixed typo: changed 開SEO to SEO */}
      <SEO meta={SEO_DATA.register} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Register Your Project</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Ready to start your Final Year Project, IEEE Paper, or Academic Support? Fill in the registration form below and our team will contact you shortly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
             <div className="text-3xl mb-4">🎓</div>
             <h3 className="font-bold text-slate-900 mb-2">Final Year Projects</h3>
             <p className="text-slate-500 text-sm">HW, SW, & Simulation projects for all domains.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
             <div className="text-3xl mb-4">📄</div>
             <h3 className="font-bold text-slate-900 mb-2">IEEE Support</h3>
             <p className="text-slate-500 text-sm">Writing, Plagiarism & AI reduction services.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
             <div className="text-3xl mb-4">💼</div>
             <h3 className="font-bold text-slate-900 mb-2">Career Services</h3>
             <p className="text-slate-500 text-sm">ATS Resumes and interview guidance.</p>
          </div>
        </div>

        {/* Live Google Form Container */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200 relative min-h-[600px]">
           <div className="bg-slate-900 text-white p-6 text-center">
              <h2 className="text-xl font-bold tracking-tight">Student Registration Form</h2>
              <p className="text-slate-400 text-sm uppercase tracking-widest mt-1">MSN PROJECTSSS - MansInnovion</p>
           </div>
           
           {/* Custom Loading State */}
           {isFormLoading && (
             <div className="absolute inset-0 z-20 bg-white flex flex-col items-center justify-center p-12 mt-[88px]">
               <div className="relative">
                 <div className="w-16 h-16 border-4 border-slate-100 border-t-[#fdb813] rounded-full animate-spin"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-8 h-8 bg-[#fdb813]/20 rounded-full animate-pulse"></div>
                 </div>
               </div>
               <p className="mt-6 text-slate-900 font-bold text-lg animate-pulse">Connecting to secure form...</p>
               <p className="text-slate-400 text-xs uppercase tracking-widest mt-2">Please wait a moment</p>
             </div>
           )}

           <div className={`w-full flex justify-center bg-white min-h-[1700px] transition-opacity duration-700 ${isFormLoading ? 'opacity-0' : 'opacity-100'}`}>
             <iframe 
               src="https://docs.google.com/forms/d/e/1FAIpQLSfoMc97zcuIhUdtsGl8nHQeEBAF0jYJhRCrdJwwH5kFwod-xg/viewform?usp=dialog&embedded=true" 
               width="100%" 
               height="1689" 
               frameBorder="0" 
               marginHeight={0} 
               marginWidth={0}
               className="max-w-4xl mx-auto"
               title="MSN PROJECTSSS Registration Form"
               onLoad={() => setIsFormLoading(false)}
             >
               Loading…
             </iframe>
           </div>
        </div>

        <div className="mt-16 bg-orange-600 text-white rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-8">
           <div>
             <h3 className="text-2xl font-bold mb-2">Need Immediate Assistance?</h3>
             <p className="text-orange-100">If you have urgent queries, feel free to contact us directly via call or WhatsApp.</p>
           </div>
           <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex flex-col gap-2">
                {CONTACT_INFO.phones.map(p => (
                  <a 
                    key={p}
                    href={`tel:${p.replace(/\s/g, '')}`} 
                    className="px-8 py-3 bg-white text-orange-600 font-bold rounded-xl text-center hover:bg-slate-50 transition-colors shadow-lg whitespace-nowrap"
                  >
                    Call {p}
                  </a>
                ))}
              </div>
              <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-orange-500 text-white font-bold rounded-xl border border-orange-400 text-center hover:bg-orange-400 transition-colors shadow-lg self-center">WhatsApp Chat</a>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
