import React from "react";
import { Link } from "react-router-dom";
import { 
  Smartphone, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  ArrowDownCircle,
  Truck,
  ChevronRight,
  Globe,
  Database
} from "lucide-react";

const PaymentSolutions = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-emerald-600 uppercase bg-emerald-50 border border-emerald-100 rounded-full">
               <Globe size={14} /> The Digital Payments Hub
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
               Seamless <span className="text-emerald-500">Retail Payment</span> Infrastructure
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
               Simplify the world of digital payments for your customers. 
               From comprehensive utility bills to FASTag and CMS, 
               TharBnk is the ultimate payment gateway for retail outlets.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-emerald-100 flex items-center gap-2">
                   Apply for Merchant Hub <ChevronRight size={20} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-emerald-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/Bill Payments.png"
              alt="Payment Solutions Hub"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">5+ Cr</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Transactions Processed</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">1 Lakh+</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Active Merchants</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">99.9%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Billing Uptime</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">25+</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Service Categories</p>
          </div>
        </div>
      </div>

      {/* CORE SOLUTIONS SECTION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Comprehensive <span className="text-emerald-500">Service Stack</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
               Everything your shop needs to become a local payment giant. Secure, fast, and multi-functional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "Utility Bill Pay",
                desc: "Pay electricity, water, gas, and broadband bills instantly using our unified B2B portal.",
                icon: <ArrowDownCircle className="w-8 h-8" />,
                c: "blue"
              },
              {
                title: "CMS Services",
                desc: "Facilitate cash management for e-commerce and delivery partners with secure collections.",
                icon: <Truck className="w-8 h-8" />,
                c: "emerald",
                best: true
              },
              {
                title: "Insurance Premium",
                desc: "Allow customers to pay LIC and other private insurance premiums with instant digital receipts.",
                icon: <ShieldCheck className="w-8 h-8" />,
                c: "orange"
              },
              {
                title: "FASTag Recharge",
                desc: "Provide instant recharge for every major FASTag provider with high industry success rates.",
                icon: <Zap className="w-8 h-8" />,
                c: "purple"
              }
            ].map((sol, index) => (
              <div key={index} className={`group p-8 bg-white rounded-3xl border border-slate-100 hover:border-emerald-200 transition-all duration-300 shadow-sm hover:shadow-xl ${sol.best ? 'ring-2 ring-emerald-500/20' : ''}`}>
                <div className={`w-16 h-16 ${sol.best ? 'bg-emerald-600 text-white' : `bg-slate-50 text-slate-900`} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {sol.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{sol.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{sol.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE THARBNK - STANDARDIZED */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
             <div className="order-2 lg:order-1 relative">
                <div className="absolute -inset-10 bg-emerald-50 blur-[100px] rounded-full"></div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative z-10 shadow-3xl text-center">
                   <h3 className="text-2xl font-black mb-10 text-emerald-400">Merchant Dashboard</h3>
                   <div className="bg-white/5 p-8 rounded-2xl border border-white/10 mb-8 text-left space-y-4">
                       <div className="flex items-center gap-3">
                          <ShieldCheck size={18} className="text-emerald-500" />
                          <p className="text-slate-400 text-sm">99.9% Up-Time Protocol</p>
                       </div>
                       <div className="flex items-center gap-3">
                          <Database size={18} className="text-emerald-500" />
                          <p className="text-slate-400 text-sm">Centralized Monthly Reporting</p>
                       </div>
                       <div className="flex items-center gap-3">
                          <TrendingUp size={18} className="text-emerald-500" />
                          <p className="text-slate-400 text-sm">Real-time Margin Settlements</p>
                       </div>
                   </div>
                   <Link to="/register">
                    <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold transition-all w-full">
                       Access Portal
                    </button>
                   </Link>
                </div>
             </div>

             <div className="order-1 lg:order-2">
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Master the World of <span className="text-emerald-500">Retail Fintech</span></h2>
                 <p className="text-lg text-slate-600 mb-10 leading-relaxed italic">
                    Transform your shop into the go-to payment station for your community.
                 </p>
                 <div className="space-y-6">
                    {[
                      {t: "99.9% Up-Time", d: "Transactional consistency powered by multiple server clusters.", i: <Zap size={20}/>},
                      {t: "Centralized Reporting", d: "Access every transaction receipt and ledger movement in real-time.", i: <ShieldCheck size={20}/>},
                      {t: "Auto-Refund System", d: "Failed transactions are auto-credited back within seconds.", i: <Smartphone size={20}/>}
                    ].map((step, idx) => (
                      <div key={idx} className="flex gap-6 items-center bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center shrink-0">
                           {step.i}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{step.t}</h4>
                          <p className="text-slate-500 text-xs">{step.d}</p>
                        </div>
                      </div>
                    ))}
                 </div>
             </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-5xl mx-auto bg-emerald-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-emerald-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Scale Your Retail Success Today</h2>
                <p className="text-lg text-emerald-100 mb-10 max-w-2xl mx-auto">Take the first step toward building a highly profitable retail ecosystem with TharBnk's elite payment infrastructure.</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-emerald-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl">
                         Create Merchant ID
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

export default PaymentSolutions;
