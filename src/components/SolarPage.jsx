import React from "react";
import { Link } from "react-router-dom";
import { 
  Sun, 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Clock, 
  ChevronRight,
  BatteryCharging
} from "lucide-react";

const SolarPage = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-orange-600 uppercase bg-orange-50 border border-orange-100 rounded-full">
               <Sun size={14} /> Eco-Friendly Energy Solutions
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
               Power Your Future With <span className="text-orange-600">Solar Energy</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
               Join the green revolution. Provide high-quality solar installation 
               services and harness solar power to reduce electricity bills.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-orange-100 flex items-center gap-2">
                   Partner as Solar Agent <ChevronRight size={20} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-orange-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/solar_hero.png"
              alt="Solar Energy Service"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-orange-600 mb-2">100%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Renewable Energy</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-orange-600 mb-2">90%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Bill Reduction</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-orange-600 mb-2">ZERO</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Carbon Impact</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-orange-600 mb-2">25YRS</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Panel Warranty</p>
          </div>
        </div>
      </div>

      {/* SOLUTIONS SECTION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Advanced <span className="text-orange-600">Solar Solutions</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
               Empowering India with clean energy. Comprehensive solar services tailored for residential and commercial spaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                t: "Site Survey",
                d: "Assess solar potential and provide a custom installation plan.",
                i: <BatteryCharging className="w-8 h-8" />,
              },
              {
                t: "Premium Hardware",
                d: "Top-tier solar panels with industry-leading efficiency warranties.",
                i: <Zap className="w-8 h-8" />,
                best: true
              },
              {
                t: "Grid Connectivity",
                d: "Facilitating net-metering and government subsidies easily.",
                i: <TrendingUp className="w-8 h-8" />,
              },
              {
                t: "Expert Installation",
                d: "Professional engineering team ensuring optimal placement.",
                i: <ShieldCheck className="w-8 h-8" />,
              }
            ].map((feature, i) => (
              <div key={i} className={`group p-8 bg-white rounded-3xl border border-slate-100 hover:border-orange-200 transition-all duration-300 shadow-sm hover:shadow-xl ${feature.best ? 'ring-2 ring-orange-500/20' : ''}`}>
                <div className={`w-16 h-16 ${feature.best ? 'bg-orange-600 text-white' : 'bg-orange-50 text-orange-600'} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.i}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.t}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE THARBNK - STANDARDIZED */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
             <div>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Empowering India <br/><span className="text-orange-600">Shop by Shop</span></h2>
                 <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    Turn your retail outlet into a specialized clean energy station. Infinite growth with zero physical footprint.
                 </p>
                 <div className="space-y-8">
                    {[ 
                      {t: "Instant Quote", d: "Calculate savings and system size within seconds.", i: <Zap size={20}/>},
                      {t: "Government Subsidy", d: "Assistance in applying for residential solar subsidies.", i: <ShieldCheck size={20}/>},
                      {t: "24/7 Monitoring", d: "Dedicated support for system maintenance and performance.", i: <Clock size={20}/>}
                    ].map((step, idx) => (
                      <div key={idx} className="flex gap-6 items-center bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="w-14 h-14 bg-orange-600 text-white rounded-xl flex items-center justify-center shrink-0">
                           {step.i}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{step.t}</h4>
                          <p className="text-slate-500 text-xs">{step.d}</p>
                        </div>
                      </div>
                    ))}
                 </div>
             </div>

             <div className="relative">
                <div className="absolute -inset-10 bg-orange-50 blur-[100px] rounded-full"></div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative z-10 shadow-3xl text-center">
                   <h3 className="text-2xl font-black mb-10 text-orange-400">Solar Hub Program</h3>
                   <div className="bg-white/5 p-8 rounded-2xl border border-white/10 mb-8">
                       <p className="text-slate-400 text-sm mb-4 italic">"Become a sustainable energy lead provider."</p>
                       <p className="text-2xl font-black text-white mb-6 tracking-tight">SOLAR RETAILE DASHBOARD</p>
                       <Link to="/register">
                        <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-xl font-bold transition-all w-full">
                           Onboard Dashboard
                        </button>
                       </Link>
                   </div>
                   <p className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">Infinite Growth Potential</p>
                </div>
             </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-5xl mx-auto bg-orange-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-orange-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Ready to Become the <br/> Solar Hero of your Area?</h2>
                <p className="text-lg text-orange-100 mb-10 max-w-2xl mx-auto">Join the TharBnk network and facilitate solar installations.</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-orange-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-orange-50 transition-all shadow-xl">
                         Join Solar Network
                      </button>
                    </Link>
                </div>
             </div>
             <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-white/10 rounded-full blur-[80px]"></div>
             <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 bg-orange-900/20 rounded-full blur-[80px]"></div>
        </div>
      </section>
    </div>
  );
};

export default SolarPage;
