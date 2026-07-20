import React from "react";
import { Link } from "react-router-dom";
import { 
  Gift, 
  Zap, 
  Smartphone, 
  ShieldCheck, 
  Heart,
  ChevronRight,
  ShoppingCart
} from "lucide-react";

const GiftCardPage = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-emerald-600 uppercase bg-emerald-50 border border-emerald-100 rounded-full">
               <Gift size={14} /> Digital Gifting Hub
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
               Sell The World's Best <span className="text-emerald-600">Gift Cards</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
               Become the local destination for digital brand vouchers. 
               Amazon, Google Play, Netflix, and 100+ premium brands instantly.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-emerald-100 flex items-center gap-2">
                   Register as Merchant <ChevronRight size={20} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-emerald-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/rewards_hero.png"
              alt="Gift Cards Service"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">100+</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Global Brands</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">INSTANT</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Issuance Speed</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">UP TO 8%</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Merchant Margin</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">ZERO</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Inventory Risk</p>
          </div>
        </div>
      </div>

      {/* SOLUTIONS SECTION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Empower <span className="text-emerald-600">Digital Consumers</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
               Digital entertainment and shopping are the new essentials. Facilitate purchases with absolute ease.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                t: "Entertainment",
                d: "Subscription codes for Netflix, Amazon Prime, or Hotstar instantly.",
                i: <Smartphone className="w-8 h-8" />,
              },
              {
                t: "Gaming Hub",
                d: "Steam, Google Play, PlayStation - become the destination for young gamers.",
                i: <Zap className="w-8 h-8" />,
                best: true
              },
              {
                t: "E-Commerce",
                d: "Enable Amazon and Flipkart gift card bookings for localized gifting.",
                i: <ShoppingCart className="w-8 h-8" />,
              },
              {
                t: "Brand Lifestyle",
                d: "Fashion and lifestyle brands like Myntra and Swiggy delivered via SMS.",
                i: <Heart className="w-8 h-8" />,
              }
            ].map((feature, i) => (
              <div key={i} className={`group p-8 bg-white rounded-3xl border border-slate-100 hover:border-emerald-200 transition-all duration-300 shadow-sm hover:shadow-xl ${feature.best ? 'ring-2 ring-emerald-500/20' : ''}`}>
                <div className={`w-16 h-16 ${feature.best ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-600'} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.i}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.t}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE THARBNK - STANDARDIZED */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
             <div>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Zero Inventory. <br/><span className="text-emerald-600">Infinite Profits.</span></h2>
                 <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    No need to stock physical cards. TharBnk's digital system generates vouchers in real-time, sending them straight to your customer's mobile.
                 </p>
                 <div className="space-y-8">
                    {[ 
                      {t: "Instant Issuance", d: "Codes generated and transferred in milliseconds.", i: <Zap size={20}/>},
                      {t: "SMS Delivery", d: "Vouchers sent directly to customer via secure SMS.", i: <Smartphone size={20}/>},
                      {t: "Authorized Reseller", d: "Legal & secure partnership with all major global brands.", i: <ShieldCheck size={20}/>}
                    ].map((step, idx) => (
                      <div key={idx} className="flex gap-6 items-center bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="w-14 h-14 bg-emerald-600 text-white rounded-xl flex items-center justify-center shrink-0">
                           {step.i}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{step.t}</h4>
                          <p className="text-slate-500 text-xs">{step.d}</p>
                        </div>
                      </div>
                    ))}
                 </div>
             </div>

             <div className="relative">
                <div className="absolute -inset-10 bg-emerald-50 blur-[100px] rounded-full"></div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative z-10 shadow-3xl text-center">
                   <h3 className="text-2xl font-black mb-10 text-emerald-400">Merchant Payouts</h3>
                   <div className="bg-white/5 p-8 rounded-2xl border border-white/10 mb-8">
                       <p className="text-slate-400 text-sm mb-4 italic">"Reward your customers with the best digital gifts."</p>
                       <p className="text-2xl font-black text-emerald-400 mb-6 tracking-tight tracking-widest">LOYALTY MERCHANT PORTAL</p>
                       <Link to="/register">
                        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold transition-all w-full">
                           Access Dashboard
                        </button>
                       </Link>
                   </div>
                   <p className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">Official License Provided</p>
                </div>
             </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION - STANDARDIZED */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-5xl mx-auto bg-emerald-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-emerald-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Ready to Become the <br/> Gifting Hero of your Area?</h2>
                <p className="text-lg text-emerald-100 mb-10 max-w-2xl mx-auto">Join the TharBnk network and sell instant digital vouchers today.</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-emerald-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl">
                         Get Certified Now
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

export default GiftCardPage;
