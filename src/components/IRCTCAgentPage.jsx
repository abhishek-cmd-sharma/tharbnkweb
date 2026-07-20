import React from "react";
import { Link } from "react-router-dom";
import { 
  Train, 
  Zap, 
  DollarSign, 
  ChevronRight,
  ClipboardCheck,
  Building2,
  Users,
  Ticket,
  CheckCircle2
} from "lucide-react";

const IRCTCAgentPage = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-purple-600 uppercase bg-purple-50 border border-purple-100 rounded-full">
              <Train size={14} /> Authorized IRCTC Partner
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
               Launch Your <span className="text-purple-600">Railway Booking</span> Agency
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
               Earn high commissions on every ticket. From Tatkal to Premium class, 
               become an authorized IRCTC agent and serve millions of travelers.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-purple-100 flex items-center gap-2">
                   Start Registering <ChevronRight size={20} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-purple-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/irctc booking.png"
              alt="IRCTC Booking Agent"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">₹40</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Max Comm / Ticket</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">1,299</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Annual Fee</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">24Hrs</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Agent Activation</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">99.9%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Server Uptime</p>
          </div>
        </div>
      </div>

      {/* REVENUE MODEL & FEATURES - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Maximize your <span className="text-purple-600">Travel Profits</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
               Train travel is India's most preferred transport mode. Tap into a market of millions with our authorized portal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            {[
              {
                t: "AC Ticket Booking",
                p: "₹40.00 Comm / Ticket",
                f: ["First AC, 2-Tier, 3-Tier", "Instant Confirmation", "Real-time Seat Map"],
                i: <Ticket className="w-8 h-8" />,
                c: "bg-purple-50 text-purple-600"
              },
              {
                t: "Non-AC / Sleeper",
                p: "₹20.00 Comm / Ticket",
                f: ["High Volume Potential", "Easy Cancellation", "24/7 Mobile App Access"],
                i: <Users className="w-8 h-8" />,
                c: "bg-purple-600 text-white",
                best: true
              },
              {
                t: "Tatkal & Special",
                p: "Priority Server Access",
                f: ["Faster Tatkal Window", "Wallet Payment Mode", "Refund Management"],
                i: <Zap className="w-8 h-8" />,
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

      {/* AUTHORIZATION PROCESS - STANDARDIZED */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
             <div>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Authorize Your Shop as a <span className="text-purple-600">Railway Counter</span></h2>
                 <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    Don't settle for personal IDs. Get an official IRCTC Agent ID and book unlimited tickets legally with transparent commissions.
                 </p>
                 <div className="space-y-8">
                    {[
                      { icon: <ClipboardCheck />, title: "Documents Required", desc: "PAN, Aadhaar Card, Unique Mobile & Email ID." },
                      { icon: <Building2 />, title: "Authorized Certification", desc: "Display your official Agent Certificate and earn customer trust instantly." }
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
                   <h3 className="text-2xl font-black mb-10 text-center text-purple-400">Digital Onboarding Path</h3>
                   <div className="space-y-8">
                      {[ 
                        {t: "Retailer Sign-up", d: "Register on TharBnk App and complete your basic E-KYC.", i: <Building2 size={20}/>},
                        {t: "Agency Fee Payment", d: "Pay the license activation fee of ₹1,299.", i: <DollarSign size={20}/>},
                        {t: "Credential Delivery", d: "Get your official credentials within 24 working hours.", i: <CheckCircle2 size={20}/>}
                      ].map((step, idx) => (
                        <div key={idx} className="flex gap-6 items-start p-4 bg-white/5 rounded-2xl border border-white/10">
                           <div className="w-11 h-11 rounded-xl bg-purple-600 flex items-center justify-center flex-shrink-0 text-white shadow-lg">
                               {step.i}
                           </div>
                           <div>
                              <h5 className="text-sm font-bold mb-1">{step.t}</h5>
                              <p className="text-slate-400 text-xs leading-relaxed">{step.d}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
        </div>
      </section>

      {/* COMPARISON TABLE SECTION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-black text-center mb-16">Agent ID vs <span className="text-purple-600">Personal ID</span></h2>
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-slate-900 text-white">
                                <th className="p-6 text-left text-sm uppercase tracking-widest font-bold">Feature</th>
                                <th className="p-6 text-left text-sm uppercase tracking-widest font-bold bg-purple-600">TharBnk Agent ID</th>
                                <th className="p-6 text-left text-sm uppercase tracking-widest font-bold text-slate-400">Personal ID</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {[
                                ["Commercial Booking", "Legal & Authorized", "Illegal (Law Violation)"],
                                ["Booking Commission", "Actual Payout (₹20-₹40)", "Strictly Restricted"],
                                ["Tatkal Timing", "Priority Access Counter", "Delayed Access"],
                                ["Wallet Mode", "Unlimited Transactions", "Capped Limits"],
                                ["Cancellations", "Instant Wallet Refund", "Delayed Bank Refund"]
                            ].map((row, i) => (
                                <tr key={i} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                                    <td className="p-6 font-bold text-slate-700">{row[0]}</td>
                                    <td className="p-6 font-black text-purple-600">{row[1]}</td>
                                    <td className="p-6 text-slate-400 italic">{row[2]}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-5xl mx-auto bg-purple-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-purple-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Ready to Become the <br/> Travel King of your Area?</h2>
                <p className="text-lg text-purple-100 mb-10 max-w-2xl mx-auto">Be the person who provides reliable, legal, and profitable train bookings.</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-purple-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all shadow-xl">
                         Register as IRCTC Partner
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

export default IRCTCAgentPage;
