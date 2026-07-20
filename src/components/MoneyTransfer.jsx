import { Link } from "react-router-dom";
import React from "react";
import { 
  Building2, 
  Zap, 
  Smartphone, 
  ShieldCheck, 
  ChevronRight,
  BarChart3,
  RefreshCw,
  MessageSquare,
  Wallet,
  Table
} from "lucide-react";

const MoneyTransfer = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-blue-600 uppercase bg-blue-50 border border-blue-100 rounded-full">
               <Building2 size={14} /> Financial Inclusion Hub
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
               Domestic <span className="text-blue-600">Money Transfer</span> Specialist
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
               TharBnk empowers you to become a trusted financial partner. 
               Enable fast, secure, and reliable domestic fund transfers to any bank account in India instantly.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-blue-100 flex items-center gap-2">
                   Start DMT Business <ChevronRight size={20} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-blue-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/Money Transfer.png"
              alt="Money Transfer Specialist"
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
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Monthly Payouts</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-2">INSTANT</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Processing Speed</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-2">99.9%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Success Rate</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-2">24/7/365</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Service Availability</p>
          </div>
        </div>
      </div>

      {/* CORE FEATURES SECTION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Powerful <span className="text-blue-600">DMT 2.0 Platform</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
               Our Domestic Money Transfer system is designed for elite speed and bank-grade security for every merchant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Optimized Limits",
                desc: "Transfer up to Rs. 25,000 per month per unique phone number using our streamlined portal.",
                icon: <BarChart3 className="w-8 h-8" />,
              },
              {
                title: "Cash Bridge",
                desc: "Senders don't need their own bank account. Bring cash to your shop, we deliver it digitally.",
                icon: <RefreshCw className="w-8 h-8" />,
                best: true
              },
              {
                title: "Instant IMPS",
                desc: "Funds reach the receiver instantly even on bank holidays and weekends with peak industry uptime.",
                icon: <Zap className="w-8 h-8" />,
              },
              {
                title: "Live Alerts",
                desc: "Both parties receive immediate SMS confirmations once the transaction is verified by the bank.",
                icon: <MessageSquare className="w-8 h-8" />,
              },
              {
                title: "Real-time Payouts",
                desc: "Enjoy highest agent commissions, credited to your digital wallet in the same second.",
                icon: <Wallet className="w-8 h-8" />,
              },
              {
                title: "Fortified Security",
                desc: "Every data point is encrypted with bank-grade security layers to protect your shop and funds.",
                icon: <ShieldCheck className="w-8 h-8" />,
              }
            ].map((item, index) => (
              <div key={index} className={`group p-8 bg-white rounded-3xl border border-slate-100 hover:border-blue-200 transition-all duration-300 shadow-sm hover:shadow-xl ${item.best ? 'ring-2 ring-blue-500/20' : ''}`}>
                <div className={`w-16 h-16 ${item.best ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE THARBNK - STANDARDIZED */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
             <div className="order-2 lg:order-1 relative">
                <div className="absolute -inset-10 bg-blue-50 blur-[100px] rounded-full"></div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative z-10 shadow-3xl text-center">
                   <h3 className="text-2xl font-black mb-10 text-blue-400">Merchant Dashboard</h3>
                   <div className="bg-white/5 p-8 rounded-2xl border border-white/10 mb-8">
                       <p className="text-slate-400 text-sm mb-4 italic">"Operational speed at the core of your store."</p>
                       <p className="text-2xl font-black text-white mb-6 uppercase tracking-widest">DMT CONTROL PANEL</p>
                       <Link to="/register">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all w-full">
                           Login to Portal
                        </button>
                       </Link>
                   </div>
                   <p className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">Secure Banking License Included</p>
                </div>
             </div>

             <div className="order-1 lg:order-2">
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Elite Operational <span className="text-blue-600">Workflow</span></h2>
                 <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    Fool-proof design for high-speed operational efficiency. Sign up, verify, and start transferring within minutes.
                 </p>
                 <div className="space-y-6">
                    {[
                      {t: "Digital Registration", d: "Sign up on our partner portal or mobile app instantly.", i: <Smartphone size={20}/>},
                      {t: "E-KYC Verification", d: "Upload documents for automated 80% instant verification.", i: <ShieldCheck size={20}/>},
                      {t: "Seamless Execution", d: "Master the portal through our zero-tech-background training.", i: <Table size={20}/>}
                    ].map((step, idx) => (
                      <div key={idx} className="flex gap-6 items-center bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center shrink-0">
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
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Ready to Scale Your Shop Profits?</h2>
                <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">Join the elite circle of TharBnk Domestic Money Transfer agents today.</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
                         Apply For Merchant Account
                      </button>
                    </Link>
                </div>
             </div>
             <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-white/10 rounded-full blur-[80px]"></div>
             <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 bg-indigo-900/20 rounded-full blur-[80px]"></div>
        </div>
      </section>
    </div>
  );
};

export default MoneyTransfer;
