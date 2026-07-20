import React from "react";
import { Link } from "react-router-dom";
import { 
  Tv, 
  ShieldCheck, 
  Zap, 
  DollarSign, 
  ChevronRight,
  Building2,
  Play,
  CheckCircle2
} from "lucide-react";

const DthRecharge = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-purple-600 uppercase bg-purple-50 border border-purple-100 rounded-full">
              <Tv size={14} /> Premium Entertainment Hub
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
               Seamless <span className="text-purple-600">DTH Top-Up</span> Studio
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
               Earn up to 4.5% commission on every recharge. Support all major DTH 
               providers with our 99.9% success rate.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-purple-100 flex items-center gap-2">
                   Start Your Agency <ChevronRight size={20} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-purple-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/DTH Recharge.png"
              alt="DTH Recharge Agent"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">4.5%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Max Comm / Top-Up</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">99.9%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Success Rate</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">INSTANT</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Plan Fetching</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">ALL</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">DTH Operators</p>
          </div>
        </div>
      </div>

      {/* REVENUE MODEL & FEATURES - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Scale Your <span className="text-purple-600">Retail Profits</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
               Turn your shop into the preferred recharge point. Offer instant top-ups and earn high margins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            {[
              {
                t: "Major Operators",
                p: "Tata Play, Airtel, Dish TV",
                f: ["Real-time Plan Comparison", "Add-on Packs Booking", "Customer ID Check"],
                i: <Play className="w-8 h-8" />,
                c: "bg-purple-50 text-purple-600"
              },
              {
                t: "High Margins",
                p: "Up to 4.5% Commission",
                f: ["Instant Wallet Payout", "No Hidden Charges", "Professional B2B Dashboard"],
                i: <DollarSign className="w-8 h-8" />,
                c: "bg-purple-600 text-white",
                best: true
              },
              {
                t: "Agent Support",
                p: "24/7 Dedicated Helpdesk",
                f: ["Marketing Banner Kits", "Transaction Audit Logs", "Multi-Login Security"],
                i: <Building2 className="w-8 h-8" />,
                c: "bg-purple-50 text-purple-600"
              }
            ].map((plan, i) => (
              <div key={i} className={`relative group p-10 rounded-3xl bg-white border border-slate-200 hover:border-purple-300 transition-all duration-300 shadow-sm hover:shadow-xl ${plan.best ? 'ring-2 ring-purple-500/20' : ''}`}>
                <div className={`w-16 h-16 ${plan.c} rounded-2xl flex items-center justify-center mb-8 mx-auto md:mx-0 group-hover:scale-110 transition-transform duration-300`}>
                  {plan.i}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.t}</h3>
                <p className="text-purple-600 font-bold mb-8 text-xl tracking-tight">{plan.p}</p>
                <ul className="space-y-4 mb-8">
                   {plan.f.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-slate-600 text-sm">
                         <CheckCircle2 size={16} className="text-emerald-500" /> {feat}
                      </li>
                   ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE THARBNK - STANDARDIZED */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
             <div>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Why TharBnk DTH <span className="text-purple-600">Enterprise Solution</span>?</h2>
                 <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    Personal apps have low success rates. With TharBnk, get a professional license to book recharges with specialized support.
                 </p>
                 <div className="space-y-8">
                    {[
                      { icon: <Zap />, title: "Instant Customer Info", desc: "Verify customer names and package validity instantly before recharge." },
                      { icon: <ShieldCheck />, title: "Failure-Proof Engine", desc: "Multi-switch operator support ensures payment is rerouted instantly if one fails." }
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-6 items-center bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="w-14 h-14 bg-purple-600 text-white rounded-xl flex items-center justify-center shrink-0">
                           {item.icon}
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
                <div className="absolute -inset-10 bg-purple-50 blur-[100px] rounded-full"></div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative z-10 shadow-3xl">
                   <h3 className="text-2xl font-black mb-10 text-center text-purple-400">Monthly Projection</h3>
                   <div className="space-y-6 text-sm">
                      <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                          <p className="text-purple-400 font-bold mb-4 uppercase tracking-widest text-[10px]">Earning Breakdown</p>
                          <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-3 text-slate-400">
                              <span>Daily Sales (₹3K)</span>
                              <span className="font-black text-white">₹120 / Day</span>
                          </div>
                          <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-3 text-slate-400">
                              <span>Monthly Earnings</span>
                              <span className="font-black text-emerald-400">₹3,600 / Mo</span>
                          </div>
                          <div className="flex justify-between items-center text-slate-400">
                              <span>Annual Profit (DTH)</span>
                              <span className="font-black text-emerald-400">₹43,200+</span>
                          </div>
                      </div>
                   </div>
                </div>
             </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-5xl mx-auto bg-purple-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-purple-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Multiply Your Small <br/> Business Earning</h2>
                <p className="text-lg text-purple-100 mb-10 max-w-2xl mx-auto italic font-medium">"Every house has a TV. Every TV needs a recharge."</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-purple-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all shadow-xl">
                         Become a DTH Partner
                      </button>
                    </Link>
                </div>
             </div>
             <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-white/10 rounded-full blur-[80px]"></div>
             <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 bg-purple-900/20 rounded-full blur-[80px]"></div>
        </div>
      </section>
    </div>
  );
};

export default DthRecharge;
