import React from "react";
import { Link } from "react-router-dom";
import { 
  DollarSign, 
  ShieldCheck, 
  Clock, 
  TrendingUp, 
  Smartphone, 
  Building2,
  Zap,
  ChevronRight
} from "lucide-react";

const CashEmiPage = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-emerald-600 uppercase bg-emerald-50 border border-emerald-100 rounded-full">
               <DollarSign size={14} /> Cash Management Solutions
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
               Maximize Your <span className="text-emerald-600">Earnings</span> With Cash & EMI
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
               Turn your retail outlet into a specialized CMS hub. Facilitate loan EMI 
               collections for 220+ billers with high commissions and zero risk.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-emerald-100 flex items-center gap-2">
                   Register as CMS Agent <ChevronRight size={20} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-emerald-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/CashLoan EMI.png"
              alt="Cash & EMI Service"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">220+</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">NBFC Partners</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">INSTANT</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Merchant Margin</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">ZERO</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Maintenance Cost</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">BBPS</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Certified Outlet</p>
          </div>
        </div>
      </div>

      {/* CORE VALUE PROPOSITION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Solving The <span className="text-emerald-600">Cash Dilemma</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
               Eliminate trips to the bank and earn double commission by recycling cash for digital transactions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                t: "Two-Way Earning",
                d: "Earn commission on EMI collection, then reuse cash for withdrawals and earn again.",
                i: <TrendingUp className="w-8 h-8" />,
              },
              {
                t: "Instant Reconciliation",
                d: "Transactions marked as 'Paid' instantly on the biller's portal with no delay.",
                i: <Zap className="w-8 h-8" />,
                best: true
              },
              {
                t: "Diverse Portfolio",
                d: "Collect for Two-Wheelers, Home Loans, Business Loans, and micro-finance.",
                i: <DollarSign className="w-8 h-8" />,
              },
              {
                t: "NPCI Approved",
                d: "Processed through secure BBPS infrastructure for 100% legal compliance.",
                i: <ShieldCheck className="w-8 h-8" />,
              }
            ].map((feature, i) => (
              <div key={i} className={`group p-8 bg-white rounded-3xl border border-slate-100 hover:border-emerald-200 transition-all duration-300 shadow-sm hover:shadow-xl ${feature.best ? 'ring-2 ring-emerald-500/20' : ''}`}>
                <div className={`w-16 h-16 ${feature.best ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-600'} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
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
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Scale Your <span className="text-emerald-600">Merchant Prowess</span></h2>
                 <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    Turn your store into an official collection point for Bajaj Finance, LIC, and 200+ major entities.
                 </p>
                 <div className="space-y-8">
                    {[ 
                      {t: "Real-time Ledgers", d: "Every collection is visible in your monthly transaction history.", i: <Clock size={20}/>},
                      {t: "Instant SMS Receipt", d: "Digital receipt sent to customer immediately after payment.", i: <Smartphone size={20}/>},
                      {t: "Direct Biller Integration", d: "Payments reach the bank instantly with no middlemen involved.", i: <Building2 size={20}/>}
                    ].map((step, idx) => (
                      <div key={idx} className="flex gap-6 items-center bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="w-14 h-14 bg-emerald-600 text-white rounded-xl flex items-center justify-center shrink-0">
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
                <div className="absolute -inset-10 bg-emerald-50 blur-[100px] rounded-full"></div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative z-10 shadow-3xl text-center">
                   <h3 className="text-2xl font-black mb-10 text-emerald-400">CMS Merchant Portal</h3>
                   <div className="bg-white/5 p-8 rounded-2xl border border-white/10 mb-8">
                       <p className="text-slate-400 text-sm mb-4 italic">"Streamline your cash inventory today."</p>
                       <p className="text-2xl font-black text-white mb-6 uppercase tracking-widest">Collection Dashboard</p>
                       <Link to="/register">
                        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold transition-all w-full">
                           Login to CMS
                        </button>
                       </Link>
                   </div>
                   <p className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">NPCI & BBPS Approved</p>
                </div>
             </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-5xl mx-auto bg-emerald-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-emerald-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Ready to Professionalize your <br/> Cash Management?</h2>
                <p className="text-lg text-emerald-100 mb-10 max-w-2xl mx-auto">Join the Elite network of TharBnk CMS partners and transform your shop.</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-emerald-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl">
                         Get Started Now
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

export default CashEmiPage;
