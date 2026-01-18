
import React from 'react';
import SEO from '../components/SEO';
import { SEO_DATA, CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="bg-white">
      <SEO meta={SEO_DATA.contact} />
      
      {/* Header */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tighter uppercase">Get in Touch</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
            Have a question about Final Year Projects, IEEE papers, or academic support? We’re here to help you with quick responses and clear guidance across our multiple office locations.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Phone */}
            <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all text-center">
              <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </div>
              <h3 className="text-lg font-bold mb-3 uppercase tracking-tighter">Phone</h3>
              <div className="space-y-2 text-slate-600 text-sm font-black tracking-tight">
                {CONTACT_INFO.phones.map(p => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="block hover:text-[#fdb813] transition-colors">{p}</a>
                ))}
              </div>
            </div>

            {/* Email */}
            <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all text-center">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 01-2 2H7a2 2 0 01-2-2V8a2 2 0 012-2h14a2 2 0 012 2v11a2 2 0 01-2 2H5a2 2 0 01-2-2v-11a2 2 0 012-2z" /></svg>
              </div>
              <h3 className="text-lg font-bold mb-3 uppercase tracking-tighter">Email</h3>
              <p className="text-slate-600 text-sm font-black break-all tracking-tight">{CONTACT_INFO.email}</p>
            </div>

            {/* WhatsApp */}
            <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all text-center">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.634 1.437h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-3 uppercase tracking-tighter">WhatsApp</h3>
              <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="text-green-600 font-black hover:underline text-sm uppercase tracking-widest">Chat Now</a>
            </div>

            {/* Locations Card */}
            <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all text-center">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <h3 className="text-lg font-bold mb-3 uppercase tracking-tighter">Our Offices</h3>
              <div className="space-y-4">
                {CONTACT_INFO.locations.map((loc, idx) => (
                  <div key={idx}>
                    <p className="text-[10px] text-[#fdb813] font-black uppercase tracking-widest mb-1">{loc.label}</p>
                    <a 
                      href={loc.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-slate-600 font-bold hover:text-[#fdb813] transition-colors text-[10px] leading-tight block underline decoration-slate-200 underline-offset-2"
                    >
                      {loc.address}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details & Hours */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 p-12 text-slate-800 font-black text-[12rem] opacity-20 pointer-events-none uppercase">OFFICES</div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-black mb-8 uppercase tracking-tighter italic">🧭 Our Reach</h2>
              <p className="text-slate-400 mb-8 font-medium">We have expanded our presence to better serve students and researchers across major technical hubs in India.</p>
              <div className="space-y-4">
                {CONTACT_INFO.locations.map((loc, idx) => (
                  <div key={idx} className="p-5 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                    <h4 className="text-orange-500 font-black text-xs uppercase tracking-widest mb-2">{loc.label}</h4>
                    <p className="text-slate-300 font-bold text-sm uppercase tracking-tight mb-3">{loc.address}</p>
                    <a href={loc.link} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                       View Map Direction ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black mb-8 uppercase tracking-tighter italic">🕒 Working Hours</h2>
              <div className="bg-white/5 rounded-3xl p-8 border border-white/10 shadow-2xl">
                 <div className="flex justify-between items-center py-5 border-b border-white/10">
                    <span className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Monday – Saturday</span>
                    <span className="text-white font-black uppercase tracking-tight">9:00 AM – 8:00 PM</span>
                 </div>
                 <div className="flex justify-between items-center py-5">
                    <span className="text-slate-400 font-black uppercase tracking-widest text-[10px]">Sunday</span>
                    <span className="text-orange-400 font-black uppercase tracking-tight">Available via WhatsApp</span>
                 </div>
              </div>

              <div className="mt-12 text-center md:text-left">
                <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">Serving Students India-Wide</h3>
                <p className="text-slate-400 mb-8 leading-relaxed font-medium">Whether you’re just starting your project or stuck midway, MSN PROJECTSSS is committed to guiding you every step of the way with precise academic direction from our hubs in Andhra Pradesh, Hyderabad, and Bengaluru.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href="#/register"
                    className="inline-block px-10 py-5 bg-[#fdb813] text-slate-900 font-black rounded-xl hover:bg-orange-500 transition-all shadow-xl shadow-orange-900/40 text-center uppercase tracking-widest text-xs"
                  >
                    Register Your Project
                  </a>
                  <a 
                    href="https://wa.me/916301189246"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-10 py-5 bg-white/10 text-white font-black border border-white/20 rounded-xl hover:bg-white/20 transition-all text-center uppercase tracking-widest text-xs"
                  >
                    WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Branding */}
      <section className="py-24 bg-white text-center border-t border-slate-50">
         <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-[10px] mb-4">A Unit of MansInnovion Pvt. Ltd.</p>
         <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">🌟 MSN PROJECTSSS – Ideas To Impact</h2>
      </section>
    </div>
  );
};

export default Contact;
