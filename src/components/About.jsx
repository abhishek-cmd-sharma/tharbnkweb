import React from "react";
import { Link } from "react-router-dom";
import { 
  Cpu, 
  Layers, 
  Network, 
  Target, 
  Eye, 
  Users, 
  ShieldCheck, 
  Zap,
  ChevronRight,
  TrendingUp,
  Globe
} from "lucide-react";

/**
 * Optimized Image Component for brand storytelling
 */
const BrandImage = ({ src, alt, className }) => (
  <div className={`relative overflow-hidden rounded-[2rem] ${className}`}>
    <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply"></div>
    <img
      src={`${src}?auto=format&fit=crop&w=1200&q=80`}
      className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
      alt={alt}
      loading="lazy"
      onError={(e) => { 
        e.target.onerror = null; 
        e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; 
      }} 
    />
  </div>
);

const About = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - PREMIUM BRAND STORY */}
      <section className="relative bg-white pt-24 pb-32 md:pt-40 md:pb-48 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-sm font-bold tracking-wider text-blue-600 uppercase bg-blue-50 border border-blue-100 rounded-full">
               <Globe size={14} /> The Future of Indian Fintech
            </div>
            <h1 className="text-5xl md:text-8xl font-black leading-tight text-slate-900 mb-10 tracking-tight">
               Financial Inclusion <br/> <span className="text-blue-600">Reimagined.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-12 leading-relaxed max-w-2xl font-medium">
               TharBnk is a state-of-the-art B2B Digital Platform registered under 
               the Start-up India program, dedicated to bridging the financial gap in rural India.
            </p>
            <div className="flex flex-wrap gap-6">
               <Link to="/register">
                 <button className="bg-slate-900 hover:bg-black text-white px-12 py-5 rounded-2xl font-bold text-lg transition-all shadow-2xl flex items-center gap-2">
                    Join the Movement <ChevronRight size={20} />
                 </button>
               </Link>
            </div>
          </div>
        </div>

        {/* ABSTRACT BRAND ASSET */}
        <div className="absolute top-0 right-0 w-1/3 h-full hidden lg:block">
           <div className="absolute inset-0 bg-gradient-to-l from-white via-transparent to-transparent z-10"></div>
           <BrandImage 
             src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d" 
             className="w-full h-full rounded-none rounded-l-[10rem]" 
             alt="Our Visionaries"
           />
        </div>
      </section>

      {/* CORE IDENTITY STATS */}
      <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-12 md:p-20 grid grid-cols-1 md:grid-cols-3 gap-16">
           <div className="text-center md:text-left">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-[1.5rem] flex items-center justify-center mb-8 mx-auto md:mx-0 shadow-xl shadow-blue-200">
                 <Users size={32} />
              </div>
              <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">50,000+</h3>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Active Partners Nationwide</p>
           </div>
           <div className="text-center md:text-left md:border-l border-slate-100 md:pl-16">
              <div className="w-16 h-16 bg-emerald-500 text-white rounded-[1.5rem] flex items-center justify-center mb-8 mx-auto md:mx-0 shadow-xl shadow-emerald-200">
                 <ShieldCheck size={32} />
              </div>
              <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Secure</h3>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Bank-Grade AI Infrastructure</p>
           </div>
           <div className="text-center md:text-left md:border-l border-slate-100 md:pl-16">
              <div className="w-16 h-16 bg-blue-900 text-white rounded-[1.5rem] flex items-center justify-center mb-8 mx-auto md:mx-0 shadow-xl shadow-slate-300">
                 <Target size={32} />
              </div>
              <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">1.5M+</h3>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Target Retail Network</p>
           </div>
        </div>
      </div>

      {/* COMPANY STORY SECTION */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
           <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-6">
                 <BrandImage src="https://images.unsplash.com/photo-1556761175-4b46a572b786" className="h-64 mt-12" alt="Fintech Innovation" />
                 <BrandImage src="https://images.unsplash.com/photo-1531498860502-7c67cf02f657" className="h-64" alt="National Network" />
              </div>
              <BrandImage src="https://images.unsplash.com/photo-1621641032193-23b5700d24bc?q=80&w=2000" className="h-48 mt-6 w-full" alt="Digital Prosperity" />
           </div>

           <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Our Mission: Transform India's <span className="text-blue-600">Retail Landscape</span></h2>
              <div className="space-y-8">
                 <p className="text-lg text-slate-600 leading-relaxed font-medium capitalize">
                    "We are a 360-degree company focused on technology-driven solutions for primary users to make India financially inclusive."
                 </p>
                 <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-white rounded-2xl border border-slate-200 flex items-center justify-center shrink-0 shadow-sm text-blue-600">
                       <Zap size={24} />
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-slate-900 mb-2">Seamless Technology</h4>
                       <p className="text-slate-500 text-sm leading-relaxed italic">Leveraging AI to make B2B transactions as easy as tap-and-pay for over 50k+ partners.</p>
                    </div>
                 </div>
                 <div className="flex gap-6 items-start">
                    <div className="w-14 h-14 bg-white rounded-2xl border border-slate-200 flex items-center justify-center shrink-0 shadow-sm text-emerald-600">
                       <TrendingUp size={24} />
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-slate-900 mb-2">Maximum Profitability</h4>
                       <p className="text-slate-500 text-sm leading-relaxed italic">Empowering every local shop to become a decentralized digital bank branch with massive payout potential.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* VISION & MISSION BRANDING */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] -mr-40 -mt-40"></div>
         <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-[100px] -ml-40 -mb-40"></div>
         
         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-32 relative z-10">
            <div>
               <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-10 border border-white/20">
                  <Eye className="text-white" size={32} />
               </div>
               <h3 className="text-4xl font-black mb-8 text-blue-400 tracking-tight">Our Vision</h3>
               <p className="text-2xl text-slate-300 leading-relaxed font-light italic">
                 "Empowering people's dreams of being an independent business owner and making it a reality across every corner of India."
               </p>
            </div>
            <div>
               <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-10 border border-white/20">
                  <Target className="text-white" size={32} />
               </div>
               <h3 className="text-4xl font-black mb-8 text-emerald-400 tracking-tight">Our Mission</h3>
               <p className="text-2xl text-slate-300 leading-relaxed font-light italic">
                 "To build India's largest and most reliable network of independent digital business owners through innovation and trust."
               </p>
            </div>
         </div>
      </section>

      {/* WHAT WE DO - GRID */}
      <section className="py-32 bg-white">
         <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
               <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight">The Core of <span className="text-blue-600">TharBnk</span></h2>
               <p className="text-lg text-slate-500 leading-relaxed italic animate-pulse font-bold">"Advanced interfaces. Unlimited potential. One wallet."</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
               {[
                 {
                   t: "Technology Driven",
                   d: "Developed with the most secure tech interfaces to ensure trust across web & mobile platforms.",
                   i: <Cpu className="w-8 h-8" />
                 },
                 {
                   t: "Multiple Services",
                   d: "Financial and utility services under one wallet. Unlimited income potential for every retailer.",
                   i: <Layers className="w-8 h-8" />,
                   highlight: true
                 },
                 {
                   t: "Advanced Network",
                   d: "Connecting accounting firms, developers, and retailers through enterprise REST APIs.",
                   i: <Network className="w-8 h-8" />
                 }
               ].map((card, idx) => (
                 <div key={idx} className={`group p-12 rounded-[3rem] transition-all duration-500 hover:-translate-y-4 ${card.highlight ? 'bg-blue-600 text-white shadow-3xl shadow-blue-200' : 'bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl'}`}>
                    <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center mb-10 group-hover:rotate-12 transition-transform duration-500 ${card.highlight ? 'bg-white/20' : 'bg-blue-600 text-white'}`}>
                       {card.i}
                    </div>
                    <h4 className="text-2xl font-black mb-6 tracking-tight">{card.t}</h4>
                    <p className={`text-lg leading-relaxed ${card.highlight ? 'text-blue-50' : 'text-slate-500'}`}>{card.d}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* FINAL CALL TO BRAND STORY */}
      <section className="bg-slate-50 pt-20 pb-32 px-6">
         <div className="max-w-5xl mx-auto bg-slate-900 rounded-[3rem] p-16 md:p-24 text-center text-white relative overflow-hidden shadow-3xl">
            <div className="relative z-10">
               <h2 className="text-4xl md:text-6xl font-black mb-10 leading-tight">Ready to Write the <br/> Future of Banking?</h2>
               <Link to="/register">
                 <button className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-5 rounded-2xl font-bold text-xl transition-all shadow-xl shadow-blue-900">
                    Apply to Join our Network
                 </button>
               </Link>
            </div>
            <div className="absolute top-0 right-0 w-full h-full opacity-10">
               <img src="https://images.unsplash.com/photo-1621641032193-23b5700d24bc?q=80&w=2000" className="w-full h-full object-cover" alt="Background" />
            </div>
         </div>
      </section>
    </div>
  );
};

export default About;
