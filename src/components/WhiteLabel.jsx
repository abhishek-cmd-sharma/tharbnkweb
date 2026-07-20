import { Link } from "react-router-dom";
import React from "react";
import { 
  Building2, 
  Smartphone, 
  TrendingUp, 
  ChevronRight,
  Database,
  Layout,
  Code2,
  Mail,
  PieChart,
  Target,
  ArrowRight
} from "lucide-react";

/**
 * Optimized Image Component for enterprise branding
 */
const BrandImage = ({ src, alt, className }) => (
  <div className={`relative overflow-hidden rounded-[2rem] ${className}`}>
    <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply"></div>
    <img
      src={src}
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

const WhiteLabel = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - PREMIUM ENTERPRISE */}
      <section className="relative bg-white pt-24 pb-32 md:pt-40 md:pb-48 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-sm font-bold tracking-wider text-blue-600 uppercase bg-blue-50 border border-blue-100 rounded-full">
               <Building2 size={14} /> Global B2B Infrastructure
            </div>
            <h1 className="text-5xl md:text-8xl font-black leading-tight text-slate-900 mb-10 tracking-tighter">
               Launch Your <br/> <span className="text-blue-600">Fintech Empire.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-12 leading-relaxed max-w-xl font-medium">
               Start your own branded multi-service platform without the complexity 
               of developing IT infrastructure. We provide the stack; you build the brand.
            </p>
            <div className="flex flex-wrap gap-6">
               <Link to="/contact">
                 <button className="bg-slate-900 hover:bg-black text-white px-12 py-5 rounded-2xl font-bold text-lg transition-all shadow-2xl flex items-center gap-2">
                    Consult Enterprise Desk <ChevronRight size={20} />
                 </button>
               </Link>
            </div>
          </div>

          <div className="relative">
             <div className="absolute -inset-20 bg-blue-600/10 blur-[120px] rounded-full animate-float"></div>
             <img 
               src="/api_hero_graphic_1775813608330.png" 
               alt="White Label API Infrastructure" 
               className="relative z-10 w-full h-auto drop-shadow-3xl"
             />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-12 md:p-16 grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
           <div className="md:border-r border-slate-100 last:border-0 md:pr-12">
              <h3 className="text-4xl font-black text-blue-600 mb-4 tracking-tight">₹1L+</h3>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Monthly Payout Goal</p>
           </div>
           <div className="md:border-r border-slate-100 last:border-0 md:pr-12">
              <h3 className="text-4xl font-black text-blue-600 mb-4 tracking-tight">100%</h3>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Branding Ownership</p>
           </div>
           <div className="md:border-r border-slate-100 last:border-0 md:pr-12">
              <h3 className="text-4xl font-black text-blue-600 mb-4 tracking-tight">24h</h3>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Turnaround Time</p>
           </div>
           <div>
              <h3 className="text-4xl font-black text-blue-600 mb-4 tracking-tight">Zero</h3>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Development Hassle</p>
           </div>
        </div>
      </div>

      {/* CORE ADVANTAGES - GRID */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter">Elite <span className="text-blue-600">Enterprise</span> Advantages</h2>
            <p className="text-lg text-slate-500 leading-relaxed italic">"Our back-office management tools architect your operational growth."</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Portal Management",
                desc: "Sophisticated back-office tools for seamless operations and real-time performance tracking.",
                icon: <Database className="w-8 h-8" />,
                c: "blue"
              },
              {
                title: "Design & Customization",
                desc: "Complete front-end solutions that inherit your brand's unique identity and typography.",
                icon: <Layout className="w-8 h-8" />,
                c: "emerald",
                best: true
              },
              {
                title: "Native Android App",
                desc: "Branded mobile application with lightning-fast processing and zero-lag user experience.",
                icon: <Smartphone className="w-8 h-8" />,
                c: "indigo"
              },
              {
                title: "Daily Ledger Reports",
                desc: "Automated transparency through daily transaction and commission settlement summaries.",
                icon: <PieChart className="w-8 h-8" />,
                c: "amber"
              },
              {
                title: "Corporate Mail IDs",
                desc: "Professional email infrastructure to build institutional trust with your partners.",
                icon: <Mail className="w-8 h-8" />,
                c: "blue"
              },
              {
                title: "Marketing Kits",
                desc: "Complete set of promotional materials and branding guidance for market visibility.",
                icon: <Target className="w-8 h-8" />,
                c: "emerald"
              }
            ].map((adv, index) => (
              <div key={index} className={`group p-10 rounded-[3rem] transition-all duration-500 hover:-translate-y-4 ${adv.best ? 'bg-blue-600 text-white shadow-3xl shadow-blue-200' : 'bg-white border border-slate-100 hover:shadow-2xl'}`}>
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 group-hover:rotate-12 transition-transform duration-500 ${adv.best ? 'bg-white/20' : 'bg-blue-50 text-blue-600'}`}>
                  {adv.icon}
                </div>
                <h3 className="text-2xl font-bold mb-6 tracking-tight">{adv.title}</h3>
                <p className={`text-lg leading-relaxed ${adv.best ? 'text-blue-50' : 'text-slate-500'}`}>{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT IS WHITE LABEL - BRAND STORY */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
           <div>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">What is White Label <span className="text-blue-600">Fintech?</span></h2>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed font-light italic capitalize">
                "White label refers to products created by one company but sold under another's brand. focus on relations while we handle the tech."
              </p>
              <div className="space-y-8">
                 <div className="flex gap-6 items-start bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
                    <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center shrink-0">
                       <Code2 size={24} />
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-slate-900 mb-2">Readymade Infrastructure</h4>
                       <p className="text-slate-500 text-base leading-relaxed italic">Launch AEPS, DMT, Bill Payments, and 25+ other services under your own domain within hours.</p>
                    </div>
                 </div>
                 <div className="flex gap-6 items-start bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
                    <div className="w-14 h-14 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shrink-0">
                       <TrendingUp size={24} />
                    </div>
                    <div>
                       <h4 className="text-xl font-bold text-slate-900 mb-2">Infinite Scalability</h4>
                       <p className="text-slate-500 text-base leading-relaxed italic">From local startups to national aggregators, our platform handles billions in volume per cycle.</p>
                    </div>
                 </div>
              </div>
           </div>

           <div>
              <BrandImage src="https://images.unsplash.com/photo-1556761175-4b46a572b786" className="h-[600px] w-full" alt="Enterprise Growth" />
           </div>
        </div>
      </section>

      {/* FAQS SECTION - PREMIUM ACCORDION STYLE */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter">Strategic <span className="text-blue-600">Intel.</span></h2>
            <p className="text-lg text-slate-500 uppercase font-black tracking-widest">Enterprise FAQ Framework</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              { q: "What is white labeling?", a: "Products created by one company but branded and sold by another as their own. It enables rapid market entry." },
              { q: "What services are included?", a: "AEPS, mobile recharge, domestic money transfer, bill payments, and more for the digital economy." },
              { q: "Is branding truly custom?", a: "Yes. From logos to color schemes and domain naming, the technical soul of TharBnk adapts to your identity." },
              { q: "What about tech support?", a: "TharBnk handles all backend maintenance, server security, and API updates so you never have to code." }
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all">
                <h4 className="text-xl font-bold text-blue-600 mb-4 tracking-tight">{faq.q}</h4>
                <p className="text-slate-500 text-sm leading-relaxed italic font-medium">"{faq.a}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CORPORATE CALL TO ACTION */}
      <section className="bg-white pt-20 pb-40 px-6">
         <div className="max-w-6xl mx-auto bg-slate-900 rounded-[4rem] p-16 md:p-32 text-center text-white relative overflow-hidden shadow-3xl">
            <div className="relative z-10">
               <h2 className="text-4xl md:text-7xl font-black mb-12 tracking-tighter leading-tight">Master India's <br/> Fintech Future Today.</h2>
               <div className="flex flex-col md:flex-row justify-center gap-6">
                  <Link to="/contact">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-5 rounded-3xl font-black text-lg transition-all shadow-xl shadow-blue-900 uppercase tracking-widest">
                       Partner With Us
                    </button>
                  </Link>
                  <Link to="/register">
                    <button className="bg-white/10 hover:bg-white/20 text-white px-12 py-5 rounded-3xl font-black text-lg transition-all border border-white/20 uppercase tracking-widest flex items-center justify-center gap-3">
                       Calculate Income <ArrowRight size={20} />
                    </button>
                  </Link>
               </div>
            </div>
            <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
               <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d" className="w-full h-full object-cover" alt="Background" />
            </div>
         </div>
      </section>
    </div>
  );
};

export default WhiteLabel;
