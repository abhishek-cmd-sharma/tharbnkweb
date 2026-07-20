import React from "react";
import { Link } from "react-router-dom";
import { 
  Truck, 
  MapPin, 
  Package, 
  Zap, 
  ShieldCheck, 
  Clock, 
  TrendingUp, 
  PhoneCall,
  Search,
  ChevronRight
} from "lucide-react";

const CourierServicePage = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-blue-600 uppercase bg-blue-50 border border-blue-100 rounded-full">
              Logistics & Courier Hub
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
              Become the official <span className="text-blue-600">Courier Point</span> of your city
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Turn your retail outlet into a strategic logistics center. Book parcels, 
              provide tracking, and facilitate doorstep pickups for top courier partners 
              like Shadowfax, Xpressbees, and Delhivery.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-blue-100">
                  Register as Courier Point
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-blue-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/courier_hero.png"
              alt="Courier Service"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="md:border-r border-slate-100 last:border-0 md:pr-12">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0"><Truck size={28} /></div>
            <h4 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">Service Network</h4>
            <p className="text-2xl font-black text-slate-900">28,000+ Pincodes</p>
          </div>
          <div className="md:border-r border-slate-100 last:border-0 md:pr-12">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0"><Package size={28} /></div>
            <h4 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">Commission Structure</h4>
            <p className="text-2xl font-black text-slate-900">Per Parcel Base</p>
          </div>
          <div>
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0"><Zap size={28} /></div>
            <h4 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-2">Integration Speed</h4>
            <p className="text-2xl font-black text-slate-900">Go-Live in 24h</p>
          </div>
        </div>
      </div>

      {/* CORE VALUE PROPOSITION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Advanced Logistics <span className="text-blue-600">Infrastructure</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              Empowering local shops to behave like a global logistics hub. Secure, fast, and multi-functional.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                t: "Doorstep Booking",
                d: "Accept parcels for delivery across India right from your shop counter with weight-based pricing.",
                i: <MapPin className="w-8 h-8 text-blue-600" />,
              },
              {
                t: "Multi-Partner Dispatch",
                d: "Choose between multiple courier partners to find the best rate and fastest route for your customer.",
                i: <Zap className="w-8 h-8 text-blue-600" />,
              },
              {
                t: "Hyper-Local Delivery",
                d: "Facilitate same-day or next-day delivery for customers within your local city or district.",
                i: <Clock className="w-8 h-8 text-blue-600" />,
              },
              {
                t: "Secured Insurance",
                d: "Provide optional insurance for high-value parcels to build customer confidence and trust.",
                i: <ShieldCheck className="w-8 h-8 text-blue-600" />,
              }
            ].map((feature, i) => (
              <div key={i} className="group p-8 bg-white rounded-3xl border border-slate-100 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <div className="group-hover:text-white">{feature.i}</div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.t}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{feature.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE THARBNK LOGISTICS - STANDARDIZED */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8">Master the <span className="text-blue-600">Last-Mile</span> Logistics Economy</h2>
                <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    E-commerce is booming, and every parcel needs a dispatch point. TharBnk brings the world's 
                    most sophisticated logistics technology to rural and urban shops. 
                    Handle thousands of shipments per month with ease.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-10">
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="text-3xl font-black text-blue-600 mb-1">29k+</div>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Parcels Handled Daily</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="text-3xl font-black text-blue-600 mb-1">₹1 Cr+</div>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Total Commissions Paid</p>
                    </div>
                </div>
                <Link to="/register"><button className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-black transition-all shadow-lg group">
                   Onboard as Partner <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                </button></Link>
            </div>

            <div className="relative">
                <div className="absolute -inset-10 bg-blue-50 blur-[100px] rounded-full"></div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative z-10 shadow-3xl">
                    <h3 className="text-2xl font-bold mb-8 text-blue-400">Merchant Dashboard</h3>
                    <div className="space-y-6">
                       {[
                         { icon: <Search className="text-blue-400" />, title: "Real-time Tracking", desc: "Provide your customers with live parcel status in one-click." },
                         { icon: <PhoneCall className="text-blue-400" />, title: "24/7 Logistics Support", desc: "Dedicated helpline to resolve any transit or delivery issues." },
                         { icon: <TrendingUp className="text-blue-400" />, title: "Scaleable Portfolio", desc: "Add more courier partners as your shipment volume grows." }
                       ].map((item, idx) => (
                         <div key={idx} className="flex gap-5 items-center bg-white/5 p-5 rounded-2xl border border-white/10">
                           <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                             {item.icon}
                           </div>
                           <div>
                             <p className="font-bold">{item.title}</p>
                             <p className="text-slate-400 text-xs">{item.desc}</p>
                           </div>
                         </div>
                       ))}
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Ready to Fuel the <br/> Last-Mile Delivery?</h2>
                <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">Join the TharBnk Logistics network and start your own local courier business today.</p>
                <div className="flex justify-center">
                    <Link to="/register"><button className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
                       Get Certified Today
                    </button></Link>
                </div>
             </div>
             <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-white/10 rounded-full blur-[80px]"></div>
             <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 bg-blue-900/20 rounded-full blur-[80px]"></div>
        </div>
      </section>
    </div>
  );
};

export default CourierServicePage;
