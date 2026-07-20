import React from "react";
import { Link } from "react-router-dom";
import { 
  Zap, 
  Smartphone, 
  ShieldCheck, 
  TrendingUp, 
  CreditCard,
  ChevronRight,
  LayoutDashboard
} from "lucide-react";

const UtilityBillPage = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-blue-600 uppercase bg-blue-50 border border-blue-100 rounded-full">
               The Digital Utility Hub
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
               All-In-One <span className="text-blue-600">Utility Bill</span> & Recharge
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
               Scale your income with the TharBnk BBPS portal. Facilitate 30+ utility 
               payments including Electricity, Water, and Gas instantly.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-blue-100">
                   Register as Bill Agent
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-blue-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/Utility Bill Payment.png"
              alt="Utility Bill Service"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="md:border-r border-slate-100 last:border-0 md:pr-12">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0"><LayoutDashboard size={28} /></div>
            <h4 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">Service Portfolio</h4>
            <p className="text-2xl font-black text-slate-900">30+ BBPS Services</p>
          </div>
          <div className="md:border-r border-slate-100 last:border-0 md:pr-12">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0"><Zap size={28} /></div>
            <h4 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">Success Rate</h4>
            <p className="text-2xl font-black text-slate-900">99.9% Uptime</p>
          </div>
          <div>
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0"><TrendingUp size={28} /></div>
            <h4 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">Earnings</h4>
            <p className="text-2xl font-black text-slate-900">Instant Commission</p>
          </div>
        </div>
      </div>

      {/* FEATURES SECTION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Why TharBnk Dominates <span className="text-blue-600">Bill Payments?</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
               Our technology stack is built on speed, reliability, and recurring revenue. Multi-functional for all your digital needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { t: "Elite Commissions", d: "Industry-best margins on recharges (1% - 6%) and flat commissions on bills.", i: <TrendingUp size={24}/> },
              { t: "Advanced B2B Portal", d: "State-of-the-art interface designed for speed and sub-second transaction pings.", i: <LayoutDashboard size={24}/> },
              { t: "Real-Time Wallet", d: "Commissions are instantly credited to your wallet the moment payment is successful.", i: <Zap size={24}/> },
              { t: "Multi-Switch Tech", d: "Redundant server clusters ensure high success rates even during peak loads.", i: <ShieldCheck size={24}/> }
            ].map((feature, i) => (
              <div key={i} className="group p-8 bg-white rounded-3xl border border-slate-100 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <div className="group-hover:text-white">{feature.i}</div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.t}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIZED SECTION - STANDARDIZED */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
           <div className="bg-slate-900 rounded-[2.5rem] p-10 md:p-20 text-white relative overflow-hidden shadow-2xl">
              <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                 <div>
                    <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">UPPCL & Specialized <br/><span className="text-blue-400">Bill Services</span></h2>
                    <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                       As a TharBnk partner, process UPPCL electricity bills with specialized commission tiers. 
                       High-demand service ensuring steady footfall every day.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                            <p className="text-blue-400 text-[10px] uppercase font-bold tracking-widest mb-1">Up to ₹4000</p>
                            <p className="text-2xl font-black">₹15 Flat</p>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                            <p className="text-blue-400 text-[10px] uppercase font-bold tracking-widest mb-1">Above ₹4000</p>
                            <p className="text-2xl font-black">0.30%</p>
                        </div>
                    </div>
                    <Link to="/register"><button className="flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all group">
                       View All Tiers <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button></Link>
                 </div>

                 <div className="grid grid-cols-1 gap-4">
                    {[
                      { t: "Recharge Point", d: "Highest margins on Prepaid & Postpaid recharges across all operators.", i: <Smartphone size={20}/> },
                      { t: "FASTag Ops", d: "Instant recharge for HDFC, ICICI, SBI, and other FASTag providers.", i: <Zap size={20}/> },
                      { t: "Credit Card Bill", d: "Accept CC bill payments securely with instant SMS confirmation.", i: <CreditCard size={20}/> }
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-6 items-start p-6 bg-white/5 rounded-2xl border border-white/10">
                         <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0 text-white shadow-lg">
                             {item.i}
                         </div>
                         <div>
                            <h5 className="text-base font-bold mb-1">{item.t}</h5>
                            <p className="text-slate-400 text-xs leading-relaxed">{item.d}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-blue-500/10 rounded-full blur-[80px]"></div>
           </div>
        </div>
      </section>

      {/* FAQ SECTION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-black text-center mb-16">Frequently Asked <span className="text-blue-600">Questions</span></h2>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {[
              { q: "Which app gives the highest commission?", a: "TharBnk has the complete package – the highest recharge commission, all-in-one services, and ongoing rewards for retailers." },
              { q: "What is the commission for mobile recharge?", a: "The commission varies from 1% – 6% depending on the brand. Jio is up to 3%, Tata Sky up to 4.5%, and Airtel up to 5%." },
              { q: "Who can start a bill payment business?", a: "Retail shop owners, business owners, students, and homemakers seeking extra income can start with TharBnk." },
              { q: "How do I start earning?", a: "Simply register on TharBnk, complete the KYC process, and begin offering services to earn commissions on each transaction." }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h4 className="text-lg font-bold text-slate-900 mb-4">{faq.q}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Start Your Digital <br/> Shop Today</h2>
                <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">Join 100,000+ merchants who have built their legacy with TharBnk.</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
                         Join The Network Now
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

export default UtilityBillPage;
