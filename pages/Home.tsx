
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { SEO_DATA, CONTACT_INFO, ASSETS } from '../constants';
import BrandLogo from '../components/BrandLogo';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      <SEO meta={SEO_DATA.home} />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-28 md:pb-32 bg-slate-900 text-white">
        {/* Hero Background Image Overlay */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src={ASSETS.IMAGES.HERO_BG} 
            alt="Technology Background" 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[700px] h-[700px] bg-[#fdb813]/20 rounded-full blur-[120px] z-1"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#e31e24]/10 rounded-full blur-[100px] z-1"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-12 inline-block transform hover:scale-105 transition-transform duration-500">
               <BrandLogo size={180} showTagline={true} className="mx-auto" />
            </div>

            <h2 className="text-[#fdb813] font-black uppercase tracking-[0.4em] text-xs md:text-sm mb-6 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#fdb813]/30"></span>
              MSN PROJECTSSS • BY MANSINNOVION PVT. LTD.
              <span className="h-px w-10 bg-[#fdb813]/30"></span>
            </h2>
            
            <h1 className="text-4xl md:text-8xl font-black mb-10 leading-none tracking-tighter">
              Student Project <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#fdb813]">Solutions</span>
            </h1>

            <div className="mb-12">
               <span className="inline-block bg-[#fdb813] text-slate-900 px-8 py-3 rounded-full font-black text-lg md:text-2xl uppercase tracking-tighter shadow-xl">
                 Hardware • Software • Simulation
               </span>
            </div>
            
            <p className="text-xl md:text-3xl text-slate-400 mb-14 leading-relaxed max-w-3xl mx-auto font-medium tracking-tight">
              "{CONTACT_INFO.tagline}"
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/register"
                className="w-full sm:w-auto px-16 py-7 bg-[#fdb813] text-slate-950 rounded-2xl font-black text-2xl hover:bg-white hover:scale-105 transition-all shadow-[0_20px_50px_-15px_rgba(253,184,19,0.4)] uppercase tracking-widest"
              >
                📝 Register Now
              </Link>
              <a
                href={CONTACT_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-16 py-7 bg-white/10 text-white rounded-2xl font-black text-2xl hover:bg-[#fdb813] hover:text-slate-950 transition-all border-2 border-white/20 uppercase tracking-widest text-center"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl md:text-5xl font-black text-[#e31e24] mb-2">500+</div>
              <div className="text-slate-500 font-bold uppercase tracking-widest text-sm">Projects Completed</div>
            </div>
            <div className="text-center p-8 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl md:text-5xl font-black text-[#fdb813] mb-2">100%</div>
              <div className="text-slate-500 font-bold uppercase tracking-widest text-sm">Success Rate</div>
            </div>
            <div className="text-center p-8 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">24/7</div>
              <div className="text-slate-500 font-bold uppercase tracking-widest text-sm">Student Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 uppercase">Core Expertise</h2>
          <div className="h-1.5 w-24 bg-[#fdb813] mx-auto rounded-full mb-8"></div>
          <p className="text-slate-500 max-w-2xl mx-auto font-bold uppercase tracking-widest text-xs italic">Expert guidance across various academic and research domains.</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { 
               title: "Hardware Projects", 
               icon: "🛠️", 
               image: ASSETS.IMAGES.SERVICE_HARDWARE,
               color: "orange" 
             },
             { 
               title: "Software & AI", 
               icon: "💻", 
               image: ASSETS.IMAGES.SERVICE_SOFTWARE,
               color: "blue" 
             },
             { 
               title: "Simulations", 
               icon: "📊", 
               image: ASSETS.IMAGES.SERVICE_SIMULATION,
               color: "green" 
             }
           ].map((item, idx) => (
             <div key={idx} className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all group overflow-hidden">
               <div className="h-48 overflow-hidden">
                 <img 
                   src={item.image} 
                   alt={item.title} 
                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                 />
               </div>
               <div className="p-8">
                 <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#fdb813] transition-colors -mt-14 relative z-10 border-4 border-white">
                   <span className="text-2xl">{item.icon}</span>
                 </div>
                 <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">{item.title}</h3>
                 <p className="text-slate-500 mb-6 font-medium">High-quality implementation with complete documentation and viva support.</p>
                 <Link to="/services" className="text-[#fdb813] font-black hover:text-[#e31e24] uppercase tracking-widest text-xs">View Details →</Link>
               </div>
             </div>
           ))}
        </div>
      </section>

      {/* Registration Banner */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <img 
            src={ASSETS.IMAGES.REGISTRATION_BANNER} 
            alt="Team Collaboration" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute top-0 right-0 p-12 text-[#fdb813] font-black text-9xl opacity-5 select-none">MSN</div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight tracking-tighter">
            Join the MSN PROJECTSSS Community
          </h2>
          <p className="text-slate-400 mb-12 max-w-2xl mx-auto text-lg">
            Whether you're starting from scratch or need help finishing, our team is ready to guide you to excellence.
          </p>
          <Link to="/register" className="inline-block px-12 py-5 bg-[#fdb813] text-slate-950 rounded-2xl font-black text-xl hover:bg-white hover:scale-105 transition-all shadow-2xl uppercase tracking-widest">
            Register for Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
