import React from "react";
import { Link } from "react-router-dom";
import { 
  Bike, 
  ShieldCheck, 
  Zap, 
  Clock, 
  ChevronRight,
  MapPin,
  HeartPulse,
  DollarSign
} from "lucide-react";

const BikeInsurancePage = () => {
  return (
    <div className="w-full bg-white font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-950 pt-24 pb-48 text-white">
        <div className="absolute inset-0 opacity-10">
           <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-[150px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 mb-8 text-sm font-bold tracking-wider text-blue-200 uppercase bg-blue-200/10 border border-blue-200/20 rounded-full">
               Two-Wheeler Security Specialist
            </span>
            <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] mb-8">
               Ride Stress-Free With <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-200">Bike Insurance</span>
            </h1>
            <p className="text-xl text-blue-50 mb-12 leading-relaxed max-w-xl">
               Protect your vehicle against accidents, theft, and third-party 
               damages. Instant paperless booking, multiple insurer options, 
               and best premium rates.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-12 py-5 rounded-2xl font-bold text-xl transition-all shadow-2xl shadow-blue-400/30">
                   Get Instant Quote
                </button>
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-10 bg-blue-500/10 blur-[100px] rounded-full animate-pulse"></div>
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-[4rem] border border-white/10 shadow-3xl relative z-10 overflow-hidden">
              <img
                src="/Bike Insurance.png"
                alt="TharBnk Bike Insurance"
                className="w-full h-auto rounded-[3.5rem] transform hover:scale-[1.05] transition-transform duration-700 shadow-2xl" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS */}
      <div className="max-w-7xl mx-auto px-6 -mt-24 relative z-20">
        <div className="bg-white rounded-[3rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] border border-slate-100 p-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="md:border-r border-slate-100 last:border-0 md:pr-12">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0"><ShieldCheck className="w-8 h-8" /></div>
            <h4 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">Coverage Strength</h4>
            <p className="text-3xl font-black text-slate-900">Comprehensive & TP</p>
          </div>
          <div className="md:border-r border-slate-100 last:border-0 md:pr-12">
            <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0"><Zap className="w-8 h-8" /></div>
            <h4 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">Claim Success</h4>
            <p className="text-3xl font-black text-slate-900">98% Settlement Ratio</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0"><Clock className="w-8 h-8" /></div>
            <h4 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">Issuance Cycle</h4>
            <p className="text-3xl font-black text-slate-900">Zero Paperwork</p>
          </div>
        </div>
      </div>

      {/* CORE VALUE PROPOSITION */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-8 leading-tight">Master The <span className="text-blue-600">Biker's Choice</span></h2>
            <p className="text-xl text-slate-500 leading-relaxed italic">
               Protecting every ride with industry-elite insurance protocols. Instant policies for bikes, scooters, and superbikes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            {[
              {
                t: "Third-Party Cover",
                d: "Essential legal protection against legal liability for injuries to property or person.",
                i: <MapPin className="w-10 h-10 text-blue-600" />,
                bg: "bg-blue-50"
              },
              {
                t: "Comprehensive Plan",
                d: "Total protection for your own bike against accidents, fire, natural disasters, and theft.",
                i: <Bike className="w-10 h-10 text-indigo-600" />,
                bg: "bg-indigo-50"
              },
              {
                t: "Instant Renewals",
                d: "Never miss a deadline with automatic reminder alerts and 1-click renewal system.",
                i: <Zap className="w-10 h-10 text-emerald-600" />,
                bg: "bg-emerald-50"
              },
              {
                t: "Cashless Garage",
                d: "Access to 5,000+ cashless network garages across India for seamless claim processing.",
                i: <ShieldCheck className="w-10 h-10 text-orange-600" />,
                bg: "bg-orange-50"
              }
            ].map((feature, i) => (
              <div key={i} className="group p-10 bg-white rounded-[2.5rem] border border-slate-100 hover:border-blue-200 shadow-sm hover:shadow-2xl transition-all duration-500">
                <div className={`w-20 h-20 ${feature.bg} rounded-3xl flex items-center justify-center mb-8 transform group-hover:scale-110 transition-transform duration-500`}>
                  {feature.i}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.t}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{feature.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE THARBNK BIKE INSURANCE */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
                <div className="absolute -inset-20 bg-blue-500/10 blur-[100px] rounded-full"></div>
                <div className="bg-slate-900 rounded-[3.5rem] p-16 text-white relative z-10 shadow-3xl">
                    <h3 className="text-3xl font-bold mb-10 text-blue-400 text-center">Biker Perks</h3>
                    <div className="space-y-8">
                       <div className="flex gap-6 items-center bg-white/5 p-6 rounded-3xl border border-white/10">
                          <Zap className="w-10 h-10 text-yellow-400" />
                          <div>
                            <p className="font-bold text-lg">Sub-Second Issuance</p>
                            <p className="text-slate-400 text-sm">Policy PDF sent to WhatsApp instantly after payment.</p>
                          </div>
                       </div>
                       <div className="flex gap-6 items-center bg-white/5 p-6 rounded-3xl border border-white/10">
                          <HeartPulse className="w-10 h-10 text-red-400" />
                          <div>
                            <p className="font-bold text-lg">Personal Accident Cover</p>
                            <p className="text-slate-400 text-sm">Optional ₹15 Lakh accidental cover for the owner-driver.</p>
                          </div>
                       </div>
                       <div className="flex gap-6 items-center bg-white/5 p-6 rounded-3xl border border-white/10">
                          <DollarSign className="w-10 h-10 text-emerald-400" />
                          <div>
                            <p className="font-bold text-lg">Lowest Premium Guarantee</p>
                            <p className="text-slate-400 text-sm">Compare rates from 15+ top Indian insurers on one page.</p>
                          </div>
                       </div>
                    </div>
                </div>
            </div>

            <div>
                 <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-8 leading-tight">Master your <span className="text-blue-500">Retail Ecosystem</span></h2>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                   Turn your retail outlet into a specialized insurance station. 
                   BookPolicies for bike owners in your area and build a steady recurrent 
                   revenue through annual renewals.
                </p>
                <Link to="/register"><button className="flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl group">
                   Onboard Now <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                </button></Link>
            </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="bg-white py-32 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-blue-700 to-indigo-900 rounded-[4rem] p-16 text-center text-white relative overflow-hidden shadow-2xl">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Ready to Become the <br/> Safety Hero of your Area?</h2>
                <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">Join the TharBnk network and start selling premium bike insurance today.</p>
                <div className="flex justify-center gap-6">
                    <Link to="/register"><button className="bg-white text-blue-800 px-12 py-5 rounded-2xl font-bold text-xl hover:bg-blue-50 transition-all shadow-xl">
                       Get Certified
                    </button></Link>
                </div>
             </div>
             {/* Decorative element */}
             <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-white/5 rounded-full blur-[100px]"></div>
        </div>
      </section>
    </div>
  );
};

export default BikeInsurancePage;
