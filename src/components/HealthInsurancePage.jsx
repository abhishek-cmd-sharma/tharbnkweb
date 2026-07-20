import React from "react";
import { Link } from "react-router-dom";
import { 
  ShieldCheck, 
  Zap, 
  DollarSign, 
  ChevronRight,
  Building2,
  Users,
  ShieldAlert,
  Thermometer,
  Activity,
  CheckCircle2
} from "lucide-react";

const HealthInsurancePage = () => {
  return (
    <div className="w-full bg-white font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-rose-600 via-rose-700 to-rose-950 pt-24 pb-56 text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-white rounded-full blur-[200px] animate-pulse"></div>
           <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-rose-500 rounded-full blur-[180px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-3 px-4 py-2 mb-8 text-sm font-bold tracking-wider text-rose-100 uppercase bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
              <Activity className="w-4 h-4 animate-bounce" /> Your Life, Our Priority
            </div>
            <h1 className="text-5xl lg:text-[5.5rem] font-black leading-[1.05] mb-8">
               Secure Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-200 to-white">Healthiest</span> Future
            </h1>
            <p className="text-xl text-rose-50/90 mb-12 leading-relaxed max-w-xl font-medium">
               Medical emergencies don't give a warning. Protect your family's 
               wellness and your financial stability with India's most comprehensive 
               health coverage network.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-white text-rose-800 hover:bg-rose-50 px-12 py-5 rounded-2xl font-black text-xl transition-all shadow-2xl shadow-rose-900/40 flex items-center gap-3 group">
                   Compare Plans <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                </button>
              </Link>
              <div className="flex -space-x-4">
                 {[1,2,3].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-rose-400 flex items-center justify-center font-bold text-xs">U{i}</div>
                 ))}
                 <div className="translate-x-6 flex items-center text-sm font-bold text-rose-100 italic pt-3">
                    Trusted by 1M+ Families
                 </div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-10 bg-white/20 blur-[120px] rounded-full group-hover:scale-110 transition-transform duration-1000"></div>
            <div className="bg-white/10 backdrop-blur-2xl p-4 rounded-[4.5rem] border border-white/20 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative z-10 overflow-hidden transform hover:-rotate-2 transition-transform duration-700">
              <img
                src="/Health insurance.png"
                alt="TharBnk Health Security"
                className="w-full h-auto rounded-[3.8rem] shadow-2xl" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS */}
      <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-20">
        <div className="bg-white rounded-[4rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.12)] border border-slate-100 p-16 grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          <div>
            <div className="text-5xl font-black text-rose-600 mb-3 tracking-tight">10k+</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[0.65rem]">Network Hospitals</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-5xl font-black text-rose-600 mb-3 tracking-tight">₹1Cr</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[0.65rem]">Maximum Coverage</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-5xl font-black text-rose-600 mb-3 tracking-tight">99.8%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[0.65rem]">Claim Support Ratio</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-5xl font-black text-rose-600 mb-3 tracking-tight">2Hrs</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[0.65rem]">Cashless Approval</p>
          </div>
        </div>
      </div>

      {/* DETAILED PLANS SECTION */}
      <section className="py-40 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-5xl lg:text-6xl font-black text-slate-900 mb-8 leading-tight">Tailored Plans for <span className="text-rose-600">Every Family</span></h2>
            <p className="text-xl text-slate-500 leading-relaxed">
               Choose specialized coverage that fits your lifestyle. From individual youth plans to senior citizen security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                t: "Individual Health",
                p: "Starting ₹299/mo",
                f: ["Accident Covered", "Pre-existing Disease", "Digital Issuance"],
                i: <Activity className="w-8 h-8" />,
                c: "bg-rose-50 text-rose-600"
              },
              {
                t: "Family Floater",
                p: "Starting ₹899/mo",
                f: ["2 Adults + 3 Children", "Maternity Benefit", "Cashless Therapy"],
                i: <Users className="w-8 h-8" />,
                c: "bg-indigo-50 text-indigo-600",
                best: true
              },
              {
                t: "Senior Citizen",
                p: "Starting ₹1499/mo",
                f: ["OPD Coverage", "No Pre-policy Medical", "Critical Illness"],
                i: <Thermometer className="w-8 h-8" />,
                c: "bg-teal-50 text-teal-600"
              }
            ].map((plan, i) => (
              <div key={i} className={`relative group p-12 rounded-[3.5rem] bg-white border border-slate-200 hover:border-rose-300 transition-all duration-500 shadow-sm hover:shadow-3xl ${plan.best ? 'ring-4 ring-rose-500/10 scale-105' : ''}`}>
                {plan.best && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-rose-600 text-white px-6 py-2 rounded-full font-bold text-sm">Most Popular</div>
                )}
                <div className={`w-20 h-20 ${plan.c} rounded-[1.8rem] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500`}>
                  {plan.i}
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-2">{plan.t}</h3>
                <p className="text-rose-600 font-black mb-10 text-xl tracking-tight">{plan.p}</p>
                <ul className="space-y-5 mb-12">
                   {plan.f.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-slate-600 font-medium">
                         <CheckCircle2 className="w-5 h-5 text-emerald-500" /> {feat}
                      </li>
                   ))}
                </ul>
                <Link to="/register">
                    <button className="w-full py-5 rounded-2xl bg-slate-900 text-white font-bold text-lg hover:bg-rose-600 transition-colors">
                       Secure This Plan
                    </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY HEALTH INSURANCE SECTION */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
             <div className="order-2 lg:order-1">
                 <h2 className="text-5xl font-black text-slate-900 mb-10 leading-tight">Why You Need <span className="text-rose-600">TharBnk Health</span> Shield?</h2>
                 <div className="space-y-10">
                    <div className="flex gap-8 group">
                       <div className="flex-shrink-0 w-20 h-20 bg-rose-50 rounded-[2rem] flex items-center justify-center group-hover:bg-rose-600 transition-colors duration-500">
                          <ShieldAlert className="w-10 h-10 text-rose-600 group-hover:text-white transition-colors duration-500" />
                       </div>
                       <div>
                          <h4 className="text-2xl font-black text-slate-900 mb-3">Protection Against Inflation</h4>
                          <p className="text-slate-500 italic leading-relaxed">Medical costs are rising at 15% yearly. A plan today keeps your savings safe tomorrow.</p>
                       </div>
                    </div>
                    <div className="flex gap-8 group">
                       <div className="flex-shrink-0 w-20 h-20 bg-indigo-50 rounded-[2rem] flex items-center justify-center group-hover:bg-indigo-600 transition-colors duration-500">
                          <DollarSign className="w-10 h-10 text-indigo-600 group-hover:text-white transition-colors duration-500" />
                       </div>
                       <div>
                          <h4 className="text-2xl font-black text-slate-900 mb-3">Maximize Tax Savings</h4>
                          <p className="text-slate-500 italic leading-relaxed">Save up to ₹75,000 in income tax under Section 80D with your health premium.</p>
                       </div>
                    </div>
                    <div className="flex gap-8 group">
                       <div className="flex-shrink-0 w-20 h-20 bg-emerald-50 rounded-[2rem] flex items-center justify-center group-hover:bg-emerald-600 transition-colors duration-500">
                          <Zap className="w-10 h-10 text-emerald-600 group-hover:text-white transition-colors duration-500" />
                       </div>
                       <div>
                          <h4 className="text-2xl font-black text-slate-900 mb-3">Cashless Everything</h4>
                          <p className="text-slate-500 italic leading-relaxed">From surgery to daily medicine (OPD), pay nothing out of pocket at network hospitals.</p>
                       </div>
                    </div>
                 </div>
             </div>

             <div className="order-1 lg:order-2 relative">
                <div className="absolute -inset-10 bg-rose-500/10 blur-[100px] rounded-full animate-pulse"></div>
                <div className="bg-slate-900 rounded-[4rem] p-16 text-white relative z-10 shadow-3xl">
                   <h3 className="text-3xl font-black mb-12 text-center text-rose-400">Step-by-Step Claim Process</h3>
                   <div className="space-y-12 relative">
                      <div className="absolute left-6 top-8 bottom-8 w-1 bg-white/10"></div>
                      {[ 
                        {t: "Admit & Notify", d: "Show your TharBnk Health Card at the specialized insurance desk.", i: <Building2 className="w-6 h-6"/>},
                        {t: "Digital Verification", d: "Hospital uploads pre-authorization digital form instantly.", i: <Zap className="w-6 h-6"/>},
                        {t: "Cashless Approval", d: "Approval sent within 2 hours of verification by our experts.", i: <CheckCircle2 className="w-6 h-6 text-emerald-400"/>}
                      ].map((step, idx) => (
                        <div key={idx} className="flex gap-8 items-start relative z-10">
                           <div className="w-12 h-12 rounded-full bg-rose-600 border-4 border-slate-900 flex items-center justify-center flex-shrink-0">
                               {step.i}
                           </div>
                           <div>
                              <h5 className="text-xl font-bold mb-2">{step.t}</h5>
                              <p className="text-slate-400 text-sm leading-relaxed italic">{step.d}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-40 bg-slate-900 text-white overflow-hidden relative">
         <div className="absolute top-0 right-0 opacity-10 blur-3xl w-full h-full bg-rose-600 rounded-full translate-x-1/2 -translate-y-1/2"></div>
         <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-24 items-center mb-24">
               <div>
                  <h2 className="text-5xl font-black mb-8">Trusted by India's Largest <span className="text-rose-400 italic">Wellness Network</span></h2>
                  <p className="text-xl text-slate-400 mb-12 italic">
                     We don't just sell insurance; we manage your health life-cycle. 24/7 dedicated support desk with doctors on-call.
                  </p>
                  <div className="flex gap-12">
                     <div>
                        <div className="text-4xl font-black mb-1">1M+</div>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-[0.65rem]">Active Health Policies</p>
                     </div>
                     <div className="border-l border-white/10 pl-12">
                        <div className="text-4xl font-black mb-1">98%</div>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-[0.65rem]">Retention Rate</p>
                     </div>
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-6">
                  {["Critical Illness", "Maternity Cover", "Ayush Therapy", "Expert Opinion"].map((item, i) => (
                    <div key={i} className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors duration-500">
                       <ShieldCheck className="w-10 h-10 text-emerald-400 mb-4" />
                       <h5 className="font-bold text-lg">{item}</h5>
                    </div>
                  ))}
               </div>
            </div>

            <div className="bg-gradient-to-br from-rose-600 to-rose-900 rounded-[4rem] p-20 text-center relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(225,29,72,0.4)]">
                 <div className="relative z-10">
                    <h2 className="text-5xl font-black mb-10 leading-tight">Protect Your Health & <br/> Your Hard-Earned Wealth</h2>
                    <p className="text-2xl text-rose-100/80 mb-16 max-w-3xl mx-auto italic font-medium">Join the TharBnk wellness elite and give your family the ultimate safety net they deserve.</p>
                    <div className="flex justify-center gap-8">
                        <Link to="/register">
                          <button className="bg-white text-rose-800 px-16 py-6 rounded-3xl font-black text-2xl hover:bg-rose-50 transition-all shadow-2xl hover:scale-105 active:scale-95">
                             Enroll Your Family Now
                          </button>
                        </Link>
                    </div>
                 </div>
                 {/* Decorative background element */}
                 <div className="absolute top-0 right-0 -mr-24 -mt-24 w-[500px] h-[500px] bg-white opacity-5 rounded-full blur-[100px]"></div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default HealthInsurancePage;
