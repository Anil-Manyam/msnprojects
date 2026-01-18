
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { SEO_DATA, CONTACT_INFO, ASSETS } from '../constants';
import BrandLogo from '../components/BrandLogo';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      <SEO meta={SEO_DATA.about} />
      
      {/* Header Section */}
      <section className="bg-slate-50 py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter uppercase">About MSN PROJECTSSS</h1>
          <p className="text-orange-600 font-bold uppercase tracking-widest text-xs">A flagship initiative by MansInnovion Pvt. Ltd.</p>
        </div>
      </section>

      {/* Main Content with Flyer Integration */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-black text-slate-900 mb-8 uppercase tracking-tight">Our Academic Mission</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                MSN PROJECTSSS is an academic support initiative by <span className="font-bold text-slate-900">MansInnovion Pvt. Ltd.</span>, dedicated to empowering students with practical, industry-relevant project solutions.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed mb-6 font-medium">
                We specialize in <span className="text-[#e31e24] font-black uppercase">Final Year Projects</span> across Hardware, Software, and Simulation domains, providing comprehensive support from concept to viva-voce.
              </p>
              
              {/* Highlight Box based on Flyer */}
              <div className="bg-[#fdb813]/10 border-l-4 border-[#fdb813] p-8 rounded-r-2xl mb-8">
                <h4 className="text-slate-900 font-black uppercase tracking-widest text-[10px] mb-4">Limited Time Opportunity</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🏷️</span>
                    <span className="text-lg font-bold text-slate-800">Up to 50% OFF on specific Software Projects</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">💰</span>
                    <span className="text-lg font-bold text-slate-800">Services Starting at just ₹99/-</span>
                  </div>
                </div>
                <Link to="/register" className="mt-8 inline-block bg-slate-900 text-white px-8 py-3 rounded-xl font-black hover:bg-[#e31e24] transition-all uppercase tracking-widest text-[10px]">
                  Book Your Slot Now
                </Link>
              </div>

              <p className="text-slate-600 text-lg leading-relaxed">
                We bridge the gap between classroom theory and industry reality, ensuring every student delivers an impactful project with full technical understanding.
              </p>
            </div>
            
            <div className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border-8 border-white group">
                <img 
                  src={ASSETS.IMAGES.ABOUT_SUCCESS} 
                  alt="Student Success at MSN PROJECTSSS" 
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#fdb813] rounded-full blur-3xl opacity-20 -z-10"></div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#e31e24] rounded-full blur-3xl opacity-10 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Meet Our Leadership</h2>
            <div className="h-1.5 w-24 bg-[#fdb813] mx-auto rounded-full"></div>
            <p className="mt-6 text-slate-500 font-bold uppercase tracking-[0.2em] text-xs">The visionaries behind MansInnovion</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Founder Card */}
            <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#fdb813] to-[#e31e24] rounded-3xl rotate-6 group-hover:rotate-12 transition-transform"></div>
                  <img 
                    src={ASSETS.IMAGES.FOUNDER_PHOTO} 
                    alt="Founder" 
                    className="relative w-48 h-48 object-cover rounded-3xl shadow-lg group-hover:scale-105 transition-all duration-500"
                  />
                </div>
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-1">Manyam Jaswanth</h3>
                <p className="text-[#fdb813] font-black uppercase tracking-widest text-[10px] mb-6">Founder</p>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 italic">
                  "Our vision is to democratize high-quality technical education and project guidance for every engineering student, making innovation accessible to all."
                </p>
              </div>
            </div>

            {/* CEO Card */}
            <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e31e24] to-[#fdb813] rounded-3xl -rotate-6 group-hover:-rotate-12 transition-transform"></div>
                  <img 
                    src={ASSETS.IMAGES.CEO_PHOTO} 
                    alt="CEO & Managing Director" 
                    className="relative w-48 h-48 object-cover rounded-3xl shadow-lg group-hover:scale-105 transition-all duration-500"
                  />
                </div>
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-1">S.V.S. Mahesh Kumar</h3>
                <p className="text-[#e31e24] font-black uppercase tracking-widest text-[10px] mb-6">CEO & Managing Director</p>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 italic">
                  "At MSN PROJECTSSS, we don't just deliver projects; we build confidence. We ensure every student understands the 'why' behind the 'how'."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Highlights */}
      <section className="py-20 bg-slate-900 text-white rounded-[4rem] mx-4 md:mx-8 mb-20 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <img 
            src={ASSETS.IMAGES.ABOUT_PRICING_BG} 
            alt="Education" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl font-black mb-12 uppercase tracking-tight">Affordable Excellence</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/20 shadow-2xl">
               <div className="text-[#fdb813] font-black text-[10px] uppercase tracking-[0.4em] mb-4">Academic Services</div>
               <div className="text-5xl font-black mb-2">₹99<span className="text-2xl">/-</span></div>
               <div className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Starting At</div>
            </div>
            <div className="bg-white/10 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/20 shadow-2xl">
               <div className="text-[#e31e24] font-black text-[10px] uppercase tracking-[0.4em] mb-4">Final Year Projects</div>
               <div className="text-5xl font-black mb-2">₹999<span className="text-2xl">/-</span></div>
               <div className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Starting At</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section className="py-24 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 uppercase tracking-tighter">Ready to Make an Impact?</h2>
          <p className="text-slate-500 mb-12 max-w-2xl mx-auto font-medium">We're here to help you every step of the way, from concept to viva-voce.</p>
          <div className="flex flex-wrap justify-center gap-12">
            <div className="text-center">
              <div className="text-slate-400 text-[10px] uppercase tracking-widest font-black mb-2">Call Us</div>
              <div className="flex flex-col gap-1">
                {CONTACT_INFO.phones.map(phone => (
                  <div key={phone} className="text-xl font-black text-slate-900">{phone}</div>
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="text-slate-400 text-[10px] uppercase tracking-widest font-black mb-2">Email Us</div>
              <div className="text-xl font-black text-slate-900">{CONTACT_INFO.email}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
