import { Link } from "react-router-dom";
import React from "react";
import { 
  Building2, 
  Search, 
  ArrowDownCircle, 
  Zap, 
  ChevronRight,
  ShieldCheck,
  FileText,
  PiggyBank
} from "lucide-react";

const AepsPage = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-blue-600 uppercase bg-blue-50 border border-blue-100 rounded-full">
               <Zap size={14} /> Aadhaar Enabled Payment System
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
               Transform Your Shop Into An <span className="text-blue-600">Aadhaar ATM</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
               Bring essential banking to the last mile. Allow your customers to withdraw cash, 
               check balances, and deposit funds using only their Aadhaar authentication.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-blue-100 flex items-center gap-2">
                   Instant Registration <ChevronRight size={20} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-blue-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/AEPS.png"
              alt="Aadhaar ATM"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-2">₹50K+</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Monthly Earning</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-2">NPCI</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Certified Portal</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-2">INSTANT</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Settlement Speed</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-2">99.9%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Success Rate</p>
          </div>
        </div>
      </div>

      {/* SERVICE ARCHITECTURE - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Full-Stack <span className="text-blue-600">Digital Banking</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
               Provide every customer with the ultimate cardless banking experience. Fast, secure, and always reliable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "Balance Inquiry",
                desc: "Enable instant bank balance verification through secure Aadhaar biometric scanning.",
                icon: <Search className="w-8 h-8" />,
              },
              {
                title: "Cash Withdrawals",
                desc: "Convert your liquidity into a digital banking service for any Aadhaar-linked account.",
                icon: <ArrowDownCircle className="w-8 h-8" />,
                best: true
              },
              {
                title: "Mini Statements",
                desc: "Give your customers a clear view of their finances with mini-statements of recent activity.",
                icon: <FileText className="w-8 h-8" />,
              },
              {
                title: "Cash Deposits",
                desc: "Facilitate fund additions into accounts, driving financial inclusion effectively.",
                icon: <PiggyBank className="w-8 h-8" />,
              }
            ].map((service, index) => (
              <div key={index} className={`group p-8 bg-white rounded-3xl border border-slate-100 hover:border-blue-200 transition-all duration-300 shadow-sm hover:shadow-xl ${service.best ? 'ring-2 ring-blue-500/20' : ''}`}>
                <div className={`w-16 h-16 ${service.best ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE THARBNK - STANDARDIZED */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
             <div>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Setting Benchmarks in <span className="text-blue-600">AEPS Security</span></h2>
                 <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    TharBnk infrastructure is built on proprietary routing technology that ensures industry-leading success rates.
                 </p>
                 <div className="space-y-8">
                    {[
                      { title: 'Industry-Elite Payouts', desc: 'We offer the highest commission per transaction in the AEPS category.', i: <Zap size={20}/> },
                      { title: 'Instant Settlement Cycles', desc: 'Move your earned commissions to your bank account anytime with a single click.', i: <ShieldCheck size={20}/> },
                      { title: 'Hyper-Secure Biometrics', desc: 'Fully compliant with UIDAI and NPCI security protocols for zero-risk banking.', i: <Building2 size={20}/> }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-6 items-center bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="w-14 h-14 bg-blue-600 text-white rounded-xl flex items-center justify-center shrink-0">
                           {item.i}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{item.title}</h4>
                          <p className="text-slate-500 text-xs">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                 </div>
             </div>

             <div className="relative">
                <div className="absolute -inset-10 bg-blue-50 blur-[100px] rounded-full"></div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative z-10 shadow-3xl text-center">
                   <h3 className="text-2xl font-black mb-10 text-blue-400">Network Features</h3>
                   <div className="bg-white/5 p-8 rounded-2xl border border-white/10 mb-8">
                       <p className="text-slate-400 text-sm mb-4 italic">"Unified access for every digital merchant."</p>
                       <p className="text-2xl font-black text-white mb-6 uppercase tracking-widest">Aadhaar Control</p>
                       <Link to="/register">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all w-full">
                           Open AEPS Portal
                        </button>
                       </Link>
                   </div>
                   <p className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">UIDAI & NPCI COMPLIANT</p>
                </div>
             </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Start Your Digital Bank Today</h2>
                <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">"Join the revolution of cardless banking and serve your neighborhood."</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
                         Register as AEPS Partner
                      </button>
                    </Link>
                </div>
             </div>
             <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-white/10 rounded-full blur-[80px]"></div>
             <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 bg-blue-900/20 rounded-full blur-[80px]"></div>
        </div>
      </section>
    </div>
  );
};

export default AepsPage;
