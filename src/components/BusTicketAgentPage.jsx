import React from "react";
import { Link } from "react-router-dom";
import { 
  Bus, 
  Zap, 
  ChevronRight,
  ClipboardCheck,
  Users,
  MapPin,
  CheckCircle2,
  Ticket
} from "lucide-react";

const BusTicketingAgentPage = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-purple-600 uppercase bg-purple-50 border border-purple-100 rounded-full">
              <Bus size={14} /> Pan-India Travel Network
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
               Launch Your <span className="text-purple-600">Bus Booking</span> Hub
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
               Earn up to 4% commission on every seat. Connect your customers to 
               thousands of luxury routes with our fast booking engine.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-purple-100 flex items-center gap-2">
                   Get Your Agency ID <ChevronRight size={20} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-purple-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/Bus Ticket Agent.png"
              alt="Bus Booking Agent"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">4%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Max Comm / Seat</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">₹50K+</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Profit Potential</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">INSTANT</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Wallet Refund</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-purple-600 mb-2">ALL</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Private & Govt</p>
          </div>
        </div>
      </div>

      {/* SERVICE MODEL & FEATURES - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Scale Your <span className="text-purple-600">Travel Revenue</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
               Millions travel by bus daily. Be their booking center and earn on every journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            {[
              {
                t: "Luxury AC Coaches",
                p: "Starting 4% Comm",
                f: ["Volvo, Scania, Mercedes", "Live GPS Tracking", "M-Ticket Facility"],
                i: <Bus className="w-8 h-8" />,
                c: "bg-purple-50 text-purple-600"
              },
              {
                t: "Inter-City Sleeper",
                p: "High Volume Daily",
                f: ["Single & Double Berths", "Gender-Specific Seating", "24/7 Helpline Access"],
                i: <MapPin className="w-8 h-8" />,
                c: "bg-purple-600 text-white",
                best: true
              },
              {
                t: "Govt. Roadways",
                p: "Fixed Comm Model",
                f: ["State Transports (UPSRTC)", "Fixed Fare Guarantee", "Bulk Booking Allowed"],
                i: <CheckCircle2 className="w-8 h-8" />,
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
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Why Open a <span className="text-purple-600">Bus Counter</span>?</h2>
                 <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    Turn your shop into a full-fledged travel agency. No extra space needed.
                 </p>
                 <div className="space-y-8">
                    {[
                      { icon: <Zap />, title: "Instant Delivery", desc: "Send confirmed tickets to customer WhatsApp in seconds." },
                      { icon: <Ticket />, title: "Unified System", desc: "One wallet to book any bus or roadway across India." }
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
                   <h3 className="text-2xl font-black mb-10 text-center text-purple-400">Easy Start Guide</h3>
                   <div className="space-y-8">
                      {[ 
                        {t: "Register Free", d: "Sign-up as a Retailer with simple verification.", i: <Users size={20}/>},
                        {t: "Complete KYC", d: "Perform a quick digital E-KYC to activate travel desk.", i: <ClipboardCheck size={20}/>},
                        {t: "Book & Earn", d: "Start booking and earning commissions instantly.", i: <CheckCircle2 size={20}/>}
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

      {/* FAQ SECTION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-black text-center mb-16 underline decoration-purple-500 decoration-8 underline-offset-8">Travel Counter FAQs</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { q: "What is a Bus Booking Agent?", a: "A Bus Booking Agent helps customers reserve seats on private or government buses and earns a fixed commission." },
              { q: "Can I cancel a booked ticket?", a: "Yes, you can cancel tickets from your dashboard. Refunds are credited instantly to your wallet." },
              { q: "Which buses can I book?", a: "You can book almost all major private operators and various state roadways across India." },
              { q: "What equipment do I need?", a: "A basic smartphone or a desktop with an internet connection is all you need." }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h4 className="text-lg font-bold text-slate-900 mb-4 tracking-tight"> {faq.q}</h4>
                <p className="text-slate-500 text-sm leading-relaxed italic">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto bg-purple-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-purple-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Start Your Travel <br/> Business Today</h2>
                <p className="text-lg text-purple-100 mb-10 max-w-2xl mx-auto italic">"Join 20,000+ partners who trust TharBnk to manage their travel agency."</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-purple-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all shadow-xl">
                         Register as Bus Partner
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

export default BusTicketingAgentPage;
