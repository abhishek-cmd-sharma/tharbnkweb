import { Link } from "react-router-dom";
import React from "react";
import { 
  Building2, 
  CreditCard, 
  Search, 
  ArrowDownCircle, 
  Zap, 
  ShieldCheck
} from "lucide-react";

const MicroAtmPage = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-blue-600 uppercase bg-blue-50 border border-blue-100 rounded-full">
              Premium Banking Hardware
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
              Own the Best <span className="text-blue-600">Micro ATM</span> Machine
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Transform your retail shop into a fully functional mini-bank with TharBnk’s 
              state-of-the-art Micro ATM technology. Earn high commissions on every withdrawal.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-blue-100">
                  Register as Agent
                </button>
              </Link>
              <Link to="/contact">
                <button className="bg-white border border-slate-200 text-slate-700 px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all">
                  Enquire for Machine
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-blue-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/Micro ATM.png"
              alt="Micro ATM Machine"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-slate-900">
          <div>
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-2">₹12</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Max Comm / Swipe</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-2">₹999</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Starting Price</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-2">48Hrs</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Fast Delivery</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-blue-600 mb-2">ALL BANK</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Card Compatibility</p>
          </div>
        </div>
      </div>

      {/* SOLUTIONS SECTION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Comprehensive <span className="text-blue-600">Banking Solutions</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              Our Micro ATM machine is more than just a terminal; it's a bridge to financial inclusion for your neighborhood.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Precision Balance Inquiry",
                desc: "Provide real-time account updates securely using card-based parameters, enhancing neighborhood trust.",
                icon: <Search className="w-8 h-8" />,
                bg: "bg-blue-50 text-blue-600"
              },
              {
                title: "Instant Cash Withdrawal",
                desc: "Empower your customers to withdraw cash instantly with high-speed processing units in seconds.",
                icon: <ArrowDownCircle className="w-8 h-8" />,
                bg: "bg-blue-600 text-white"
              },
              {
                title: "Seamless Sale Integration",
                desc: "Accept digital payments for goods as a POS terminal, modernizing your shop's checkout experience.",
                icon: <CreditCard className="w-8 h-8" />,
                bg: "bg-blue-50 text-blue-600"
              }
            ].map((service, index) => (
              <div key={index} className="group p-10 bg-white rounded-3xl border border-slate-100 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className={`w-16 h-16 ${service.bg} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEFINITION SECTION - STANDARDIZED */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
             <div>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">What is a TharBnk <br/><span className="text-blue-600">Micro ATM?</span></h2>
                 <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    A Micro ATM is a portable, high-security handheld device that serves as a point-of-sale terminal for banking services. It connects wirelessly to your smartphone via Bluetooth, transforming your mobile into a powerful banking hub.
                 </p>
                 <div className="space-y-6">
                    <div className="bg-blue-50 p-6 rounded-2xl border-l-4 border-blue-600">
                        <p className="font-bold text-blue-900 mb-2 italic">"Convert your store into an ALL BANK ATM"</p>
                        <p className="text-blue-700 text-sm">Stop turning away customers because they don't have cash. Increase your shop's footfall and credibility significantly.</p>
                    </div>
                 </div>
             </div>

             <div className="relative">
                <div className="absolute -inset-10 bg-blue-50 blur-[100px] rounded-full"></div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative z-10 shadow-3xl">
                   <h3 className="text-2xl font-black mb-10 text-center text-blue-400">Merchant Benefits</h3>
                   <div className="space-y-6">
                      {[ 
                        {t: "Hyper-Local Accessibility", d: "Drastically reduce travel time for your community.", i: <Building2 size={20}/>},
                        {t: "Zero-Queue Experience", d: "Process transactions in sub-seconds compared to banks.", i: <Zap size={20}/>},
                        {t: "Guaranteed Up-Time", d: "Your 'ATM' is always stocked with your shop's liquidity.", i: <ShieldCheck size={20}/>}
                      ].map((step, idx) => (
                        <div key={idx} className="flex gap-6 items-start p-4 bg-white/5 rounded-2xl border border-white/10">
                           <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0 text-white shadow-lg">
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

      {/* PROCESS SECTION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-black mb-16 italic">The 30-Second <span className="text-blue-600">Cash Out</span> Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {step: "01", t: "Authentication", d: "Connect Micro ATM to phone & open TharBnk App."},
                  {step: "02", t: "Initialize", d: "Enter amount and customer swipes their card."},
                  {step: "03", t: "Verification", d: "Customer inputs secure ATM PIN privately."},
                  {step: "04", t: "Payout", d: "Immediate cash payout & wallet settlement."}
                ].map((item, i) => (
                  <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative group overflow-hidden">
                      <div className="text-4xl font-black text-slate-100 absolute -right-2 -bottom-2 group-hover:text-blue-50 transition-colors">{item.step}</div>
                      <h4 className="font-bold text-slate-900 mb-3 relative z-10">{item.t}</h4>
                      <p className="text-slate-500 text-xs leading-relaxed relative z-10">{item.d}</p>
                  </div>
                ))}
            </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Get Your Machine <br/> Delivered in 48 Hours</h2>
                <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">Registration is simple and fast. All you need are your Aadhaar and PAN details to begin.</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
                         Apply Now For Micro ATM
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

export default MicroAtmPage;
