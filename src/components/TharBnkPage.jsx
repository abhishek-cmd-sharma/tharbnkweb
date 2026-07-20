import React from "react";
import { Link } from "react-router-dom";
import { 
  CheckCircle2, 
  Smartphone, 
  Zap, 
  ShieldCheck, 
  Receipt,
  Tv,
  ChevronRight
} from "lucide-react";

const TharBnkPage = () => {
  return (
    <div className="w-full bg-white font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-blue-700 to-slate-950 pt-24 pb-56 text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-white rounded-full blur-[200px] animate-pulse"></div>
           <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[180px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-3 px-4 py-2 mb-8 text-sm font-bold tracking-wider text-blue-100 uppercase bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
              <Zap className="w-4 h-4 animate-bounce" /> Powering Digital Payments
            </div>
            <h1 className="text-5xl lg:text-[5.5rem] font-black leading-[1.05] mb-8">
               Seamless <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">Bill & Recharge</span> Hub
            </h1>
            <p className="text-xl text-blue-50/90 mb-12 leading-relaxed max-w-xl font-medium">
               Highest commission rates on all utility bill payments & mobile recharges. 
               Transform your shop into a digital payment center and earn on every transaction.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-white text-blue-800 hover:bg-blue-50 px-12 py-5 rounded-2xl font-black text-xl transition-all shadow-2xl shadow-blue-900/40 flex items-center gap-3 group">
                   Start Earning Now <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-10 bg-white/20 blur-[120px] rounded-full group-hover:scale-110 transition-transform duration-1000"></div>
            <div className="bg-white/10 backdrop-blur-2xl p-4 rounded-[4.5rem] border border-white/20 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative z-10 overflow-hidden transform hover:-rotate-1 transition-transform duration-700">
              <img
                src="/Mobile Recharge.png"
                alt="TharBnk Digital Payments"
                className="w-full h-auto rounded-[3.8rem] shadow-2xl scale-[1.02]" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS */}
      <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-20">
        <div className="bg-white rounded-[4rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.12)] border border-slate-100 p-16 grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          <div>
            <div className="text-5xl font-black text-blue-600 mb-3 tracking-tight">50K+</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[0.65rem]">Monthly Earnings</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-5xl font-black text-blue-600 mb-3 tracking-tight">99.9%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[0.65rem]">Transaction Success</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-5xl font-black text-blue-600 mb-3 tracking-tight">Instant</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[0.65rem]">Wallet Settlement</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-5xl font-black text-blue-600 mb-3 tracking-tight">30+</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[0.65rem]">Utility Services</p>
          </div>
        </div>
      </div>

      {/* SERVICES GRID */}
      <section className="py-40 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-5xl lg:text-6xl font-black text-slate-900 mb-8 leading-tight">One Shop. <span className="text-blue-600">All Payments.</span></h2>
            <p className="text-xl text-slate-500 leading-relaxed">
               Empower your local community by providing essential bill payment and recharge services with industry-leading commissions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                t: "Mobile Recharge",
                p: "Up to 5% Commission",
                f: ["All Major Operators", "Instant Plans View", "Prepaid & Postpaid"],
                i: <Smartphone className="w-8 h-8" />,
                c: "bg-blue-50 text-blue-600"
              },
              {
                t: "Utility Bills",
                p: "Highest Fixed Margins",
                f: ["Electricity & Gas", "Water & Landline", "Broadband Bills"],
                i: <Receipt className="w-8 h-8" />,
                c: "bg-indigo-50 text-indigo-600",
                best: true
              },
              {
                t: "DTH & Fastag",
                p: "Up to 4.5% Commission",
                f: ["Airtel, Tata Play, Dish TV", "Instant Top-ups", "All Toll Operators"],
                i: <Tv className="w-8 h-8" />,
                c: "bg-teal-50 text-teal-600"
              }
            ].map((service, i) => (
              <div key={i} className={`relative group p-12 rounded-[3.5rem] bg-white border border-slate-200 hover:border-blue-300 transition-all duration-500 shadow-sm hover:shadow-3xl ${service.best ? 'ring-4 ring-blue-500/10 scale-105' : ''}`}>
                <div className={`w-20 h-20 ${service.c} rounded-[1.8rem] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                  {service.i}
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-2">{service.t}</h3>
                <p className="text-blue-600 font-black mb-10 text-xl tracking-tight">{service.p}</p>
                <ul className="space-y-5 mb-12">
                   {service.f.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-slate-600 font-medium">
                         <CheckCircle2 className="w-5 h-5 text-emerald-500" /> {feat}
                      </li>
                   ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY THARBNK PAYMENTS */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
             <div>
                 <h2 className="text-5xl font-black text-slate-900 mb-10 leading-tight">Why TharBnk is the <span className="text-blue-600">India Leader</span></h2>
                 <p className="text-xl text-slate-600 mb-12 leading-relaxed font-medium">
                    Our BBPS-integrated platform ensures failure-proof transactions across 20+ states, including 100% coverage for UPPCL zones.
                 </p>
                 <div className="space-y-10 group">
                    <div className="flex gap-8 items-start">
                       <div className="flex-shrink-0 w-20 h-20 bg-blue-50 rounded-[2rem] flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500 shadow-lg">
                          <Zap className="w-10 h-10 text-blue-600 group-hover:text-white transition-colors duration-500" />
                       </div>
                       <div>
                          <h4 className="text-2xl font-black text-slate-900 mb-3">Real-time Settlement</h4>
                          <p className="text-slate-500 italic leading-relaxed">Commission hits your wallet the millisecond the payment is successful. No more waiting.</p>
                       </div>
                    </div>
                    <div className="flex gap-8 items-start">
                       <div className="flex-shrink-0 w-20 h-20 bg-indigo-50 rounded-[2rem] flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500 shadow-lg">
                          <ShieldCheck className="w-10 h-10 text-indigo-600 group-hover:text-white transition-colors duration-500" />
                       </div>
                       <div>
                          <h4 className="text-2xl font-black text-slate-900 mb-3">Bank-Grade Security</h4>
                          <p className="text-slate-500 italic leading-relaxed">Fully encrypted transaction tunnels to protect your shop's revenue and data.</p>
                       </div>
                    </div>
                 </div>
             </div>

             <div className="relative">
                <div className="absolute -inset-10 bg-blue-500/10 blur-[100px] rounded-full animate-pulse"></div>
                <div className="bg-slate-900 rounded-[4rem] p-16 text-white relative z-10 shadow-3xl">
                   <h3 className="text-3xl font-black mb-12 text-center text-blue-400 font-serif">The Earnings Advantage</h3>
                   <div className="space-y-10 text-lg">
                      <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                          <p className="text-blue-400 font-bold mb-2 uppercase tracking-widest text-xs">Airtel / Jio / VI</p>
                          <div className="flex justify-between items-center">
                              <span className="font-medium italic">Mobile Recharge</span>
                              <span className="text-3xl font-black text-emerald-400">Up to 5%</span>
                          </div>
                      </div>
                      <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                          <p className="text-indigo-400 font-bold mb-2 uppercase tracking-widest text-xs">Tata Sky / Dish TV</p>
                          <div className="flex justify-between items-center">
                              <span className="font-medium italic">DTH Top-ups</span>
                              <span className="text-3xl font-black text-emerald-400">Up to 4.5%</span>
                          </div>
                      </div>
                      <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                          <p className="text-teal-400 font-bold mb-2 uppercase tracking-widest text-xs">Electricity / Gas</p>
                          <div className="flex justify-between items-center">
                              <span className="font-medium italic">Utility BBPS</span>
                              <span className="text-3xl font-black text-emerald-400">Fixed ₹15+</span>
                          </div>
                      </div>
                   </div>
                </div>
             </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="bg-white py-40 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-blue-700 to-black rounded-[4rem] p-24 text-center text-white relative overflow-hidden shadow-2xl">
             <div className="relative z-10">
                <h2 className="text-5xl md:text-6xl font-black mb-10 leading-tight">Ready to Digitize <br/> Your Retail Shop?</h2>
                <p className="text-2xl text-blue-100/80 mb-16 max-w-3xl mx-auto italic font-medium font-serif leading-relaxed">
                    "Multiply your daily walk-ins by offering every household service under one single roof."
                </p>
                <div className="flex justify-center gap-8">
                    <Link to="/register">
                      <button className="bg-white text-blue-800 px-16 py-6 rounded-3xl font-black text-2xl hover:bg-blue-50 transition-all shadow-2xl hover:scale-105 active:scale-95">
                         Become a Payment Partner
                      </button>
                    </Link>
                </div>
             </div>
             {/* Decorative background element */}
             <div className="absolute top-0 right-0 -mr-24 -mt-24 w-[600px] h-[600px] bg-white opacity-5 rounded-full blur-[100px]"></div>
        </div>
      </section>
    </div>
  );
};

export default TharBnkPage;