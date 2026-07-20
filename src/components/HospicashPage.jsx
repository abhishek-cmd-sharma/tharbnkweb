import React from "react";
import { Link } from "react-router-dom";
import { 
  ShieldCheck, 
  Zap, 
  DollarSign, 
  ChevronRight,
  Building2,
  AlertCircle,
  Activity,
  PlusCircle
} from "lucide-react";

const HospicashPage = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-emerald-600 uppercase bg-emerald-50 border border-emerald-100 rounded-full">
              <PlusCircle size={14} /> Daily Cash Allowance
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
               Get ₹5000 Daily <span className="text-emerald-600">Cash Support</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
               Bridge the gap between hospital bills and actual expenses. 
               Get a fixed daily cash payout for every day you are hospitalized, 
               regardless of your actual hospital bills.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-emerald-100 flex items-center gap-2">
                   Start Saving Now <ChevronRight size={20} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-emerald-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/hospicash_hero.png"
              alt="Hospicash Protection"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">₹5k</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Daily Payout</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">30 Days</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Max Cover</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">99.5%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Settlement</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">2X</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">ICU Benefit</p>
          </div>
        </div>
      </div>

      {/* VALUE PROPOSITION GRID - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Beyond Standard <span className="text-emerald-600">Insurance</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
               Hospicash covers the 'invisible' costs – doctor fees, room rent, pharmacy bills, and loss of income during recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                t: "Daily Medical Cash",
                d: "Get a fixed cash amount for every 24 hours of hospitalization across India.",
                i: <Activity className="w-8 h-8 text-emerald-600" />,
              },
              {
                t: "Double ICU Support",
                d: "Your daily payout doubles if the patient is admitted to intensive care unit (ICU).",
                i: <AlertCircle className="w-8 h-8 text-emerald-600" />,
              },
              {
                t: "Simplified Claims",
                d: "No medical bills required. Only submit the discharge certificate for instant payout.",
                i: <ShieldCheck className="w-8 h-8 text-emerald-600" />,
              },
              {
                t: "Affordable Premiums",
                d: "Start with micro-payments. Designed specifically for low and middle-income families.",
                i: <DollarSign className="w-8 h-8 text-emerald-600" />,
              }
            ].map((feature, i) => (
              <div key={i} className="group p-8 bg-white rounded-3xl border border-slate-100 hover:border-emerald-200 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                   <div className="group-hover:text-white">{feature.i}</div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.t}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{feature.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED WORKFLOW - STANDARDIZED */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
                <div className="absolute -inset-10 bg-emerald-50 blur-[100px] rounded-full animate-pulse"></div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative z-10 shadow-3xl">
                   <h3 className="text-2xl font-black mb-10 text-center text-emerald-400">Step-by-Step Recovery</h3>
                   <div className="space-y-10 relative">
                      <div className="absolute left-[22px] top-8 bottom-8 w-0.5 bg-white/10"></div>
                      {[ 
                        {t: "Admit & Notify", d: "Inform us via the TharBnk App within 24 hours of hospitalization.", i: <Building2 size={20}/>},
                        {t: "Digital Discharge", d: "Upload a clean photo of your discharge summary from the hospital.", i: <Zap size={20}/>},
                        {t: "Instant Settlement", d: "Cash is transferred to your registered bank account within 3 business days.", i: <ShieldCheck size={20} className="text-emerald-400"/>}
                      ].map((step, idx) => (
                        <div key={idx} className="flex gap-6 items-start relative z-10">
                           <div className="w-11 h-11 rounded-full bg-emerald-600 border-4 border-slate-900 flex items-center justify-center flex-shrink-0 shadow-lg">
                               {step.i}
                           </div>
                           <div>
                              <h5 className="text-lg font-bold mb-1">{step.t}</h5>
                              <p className="text-slate-400 text-xs leading-relaxed">{step.d}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
            </div>

            <div>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Master your <span className="text-emerald-600">Retail Ecosystem</span></h2>
                <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                   Hospicash is the highest-value product in our ecosystem. Help your 
                   neighbors secure their futures and build a massive recurring revenue stream 
                   through lifelong policy renewals.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-10">
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="text-3xl font-black text-emerald-600 mb-1">₹1.5Cr+</div>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Claims Settled Fast</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="text-3xl font-black text-emerald-600 mb-1">99.8%</div>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Success Rate</p>
                    </div>
                </div>
                <Link to="/register"><button className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-black transition-all shadow-lg group">
                   Start Selling Now <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                </button></Link>
            </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-5xl mx-auto bg-emerald-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-emerald-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Ready to Become the <br/> Safety Hero of your Area?</h2>
                <p className="text-lg text-emerald-100 mb-10 max-w-2xl mx-auto">Join the TharBnk network and start selling premium Hospicash protection today.</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-emerald-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl">
                         Register as Partner
                      </button>
                    </Link>
                </div>
             </div>
             <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-white/10 rounded-full blur-[80px]"></div>
             <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 bg-emerald-900/20 rounded-full blur-[80px]"></div>
        </div>
      </section>
    </div>
  );
};

export default HospicashPage;
