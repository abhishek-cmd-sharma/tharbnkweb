import { Link } from "react-router-dom";
import React from "react";
import { CheckCircle, ShieldCheck, Zap, Globe, Users, TrendingUp, Clock, DollarSign, ChevronRight, Building2, ClipboardCheck } from "lucide-react";

const InsuranceAgent = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - STANDARDIZED */}
      <section className="relative bg-white pt-20 pb-24 md:pt-32 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-emerald-600 uppercase bg-emerald-50 border border-emerald-100 rounded-full">
              Scale Your Shop Earnings
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-slate-900 mb-8">
              Become a Certified <span className="text-emerald-600">Insurance</span> Expert
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Unlock a powerful recurring revenue stream. Sell health, motor, and general 
              insurance policies from India's top providers with zero initial investment.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link to="/register">
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-emerald-100">
                  Join as Insurance Agent
                </button>
              </Link>
              <Link to="/register">
                <button className="bg-white border border-slate-200 text-slate-700 px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all">
                  Get Commission List
                </button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute -inset-10 bg-emerald-100/50 blur-[100px] rounded-full"></div>
            <img
              src="/insurance_hero.png"
              alt="Insurance Business"
              className="relative z-10 w-full max-w-[550px] h-auto transform hover:scale-[1.02] transition-transform duration-700" 
            />
          </div>
        </div>
      </section>

      {/* STRATEGIC KPIS - STANDARDIZED */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-slate-900">
          <div>
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">₹50K+</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Monthly Potential</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">15+</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Top Partners</p>
          </div>
          <div className="md:border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">ZERO</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Activation Fee</p>
          </div>
          <div className="border-l border-slate-100">
            <div className="text-3xl md:text-4xl font-black text-emerald-600 mb-2">RECURRING</div>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Revenue System</p>
          </div>
        </div>
      </div>

      {/* WHY BECOME SECTION - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Why Become an <span className="text-emerald-600">Insurance Agent?</span></h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              Join a platform designed for modern entrepreneurs with tools that make selling simple.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { title: "Fully Automated", icon: <Zap size={32} />, desc: "Issue policy instantly through a fully automated and user-friendly portal." },
              { title: "Paperless", icon: <Globe size={32} />, desc: "Provide insurance policies to customers without any physical paperwork." },
              { title: "Zero Investment", icon: <DollarSign size={32} />, desc: "Start your business with no activation fee and access 15+ top companies." },
              { title: "Easy Process", icon: <CheckCircle size={32} />, desc: "Simple issuance with no medical checkups required for most policies." },
            ].map((item, i) => (
              <div key={i} className="group p-8 bg-white rounded-3xl border border-slate-100 hover:border-emerald-200 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION - STANDARDIZED */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-black text-center mb-20">Sale Wide Range of <span className="text-emerald-600">Insurance Products</span></h2>

          {/* HEALTH INSURANCE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
            <div>
              <div className="flex items-center gap-2 text-emerald-600 font-bold mb-4">
                <ShieldCheck size={20} />
                <span className="uppercase tracking-widest text-xs">Most Popular</span>
              </div>
              <h3 className="text-3xl font-bold mb-6">Health Insurance</h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">Partner with TharBnk to become a health insurance agent and earn attractive commissions. Help people manage medical expenses by covering hospital stays, surgeries, and doctor visits.</p>
              <Link to="/health-insurance"><button className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition-all group">
                Learn More <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button></Link>
            </div>
            <div className="bg-slate-50 rounded-3xl p-10 flex justify-center">
              <img src="/hospicash_hero.png" alt="Health Coverage" className="w-full max-w-[400px] h-auto transform hover:rotate-3 transition-transform" />
            </div>
          </div>

          {/* VEHICLE INSURANCE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="bg-slate-50 rounded-3xl p-10 flex justify-center order-2 md:order-1">
              <img src="/insurance_hero.png" alt="Vehicle Coverage" className="w-full max-w-[400px] h-auto transform hover:-rotate-3 transition-transform" />
            </div>
            <div className="order-1 md:order-2">
              <div className="flex items-center gap-2 text-emerald-600 font-bold mb-4">
                <Globe size={20} />
                <span className="uppercase tracking-widest text-xs">Motor Series</span>
              </div>
              <h3 className="text-3xl font-bold mb-6">Vehicle Insurance</h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">From two-wheelers to premium cars, provide instant protection policies. Our platform allows weight-based pricing and instant PDF delivery for all motor vehicle categories.</p>
              <div className="flex gap-4">
                 <Link to="/bike-insurance"><button className="bg-white border border-slate-200 text-slate-800 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors">Bike Insurance</button></Link>
                 <Link to="/car-insurance"><button className="bg-white border border-slate-200 text-slate-800 px-6 py-3 rounded-xl font-bold hover:bg-slate-50 transition-colors">Car Insurance</button></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ADVANTAGES GRID - STANDARDIZED */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-emerald-600 rounded-[3rem] p-12 md:p-20 text-white shadow-2xl shadow-emerald-200 relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-black mb-4">Agent Advantages</h2>
                <p className="text-emerald-100 italic">Unlock these benefits when you join our professional network.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { t: "Zero Investment", d: "Start your career without spending a single rupee.", i: <DollarSign /> },
                  { t: "Adjustable Hours", d: "Balance your job with personal life on your own terms.", i: <Clock /> },
                  { t: "Growth Opportunity", d: "Advance quickly in a high-demand, skill-based industry.", i: <TrendingUp /> },
                  { t: "Helping Others", d: "Protect families and belongings, providing peace of mind.", i: <Users /> },
                  { t: "Consistent Income", d: "Build stable, continuous income from policy renewals.", i: <TrendingUp /> },
                  { t: "Work Anywhere", d: "Total freedom to set up your workspace anywhere.", i: <Globe /> },
                  { t: "Networking", d: "Meet diverse people and grow your professional circle.", i: <Users /> },
                  { t: "Full Support", d: "Access dedicated support for all your business needs.", i: <ShieldCheck /> },
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:bg-white/20 transition-all">
                    <div className="mb-4 text-emerald-200">{item.i}</div>
                    <h3 className="font-bold text-lg mb-2">{item.t}</h3>
                    <p className="text-emerald-50 text-xs opacity-70 leading-relaxed">{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-white/10 rounded-full blur-[80px]"></div>
          </div>
        </div>
      </section>

      {/* WHO CAN BECOME - STANDARDIZED */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
             <div>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Who Can Become an <span className="text-emerald-600">Insurance Agent?</span></h2>
                 <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                    This opportunity is open to everyone, regardless of your professional background.
                 </p>
                 <div className="space-y-8">
                    {[
                      { icon: <Building2 />, title: "Business Owners", desc: "Earn extra money by offering essential services to your existing customers." },
                      { icon: <ClipboardCheck />, title: "Financial Advisors", desc: "Complement your existing services with robust insurance plans." },
                      { icon: <Users />, title: "Homemakers & Others", desc: "Flexible hours make it perfect for balancing family and professional goals." }
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-6 items-center bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="w-14 h-14 bg-emerald-600 text-white rounded-xl flex items-center justify-center shrink-0">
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
                <div className="absolute -inset-10 bg-emerald-50 blur-[100px] rounded-full"></div>
                <div className="bg-slate-900 rounded-3xl p-10 text-white relative z-10 shadow-3xl">
                   <h3 className="text-2xl font-black mb-10 text-center text-emerald-400">Commission Structure</h3>
                   <div className="space-y-6">
                      {[ 
                        {label: "Health Insurance", initial: "5% - 10%", renewal: "2% - 5%"},
                        {label: "Hospicash Insurance", initial: "10% - 15%", renewal: "2% - 5%"},
                        {label: "Vehicle (Bike/Car)", initial: "15% - 20%", renewal: "5% - 10%"},
                        {label: "General Insurance", initial: "5% - 20%", renewal: "2% - 5%"}
                      ].map((row, idx) => (
                        <div key={idx} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10">
                           <div>
                              <p className="text-sm font-bold text-emerald-400">{row.label}</p>
                              <p className="text-[10px] text-slate-500 uppercase tracking-widest">Initial Premium</p>
                           </div>
                           <div className="text-right">
                              <p className="text-lg font-black text-white">{row.initial}</p>
                              <p className="text-[10px] text-emerald-200">Renew: {row.renewal}</p>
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
        <div className="max-w-5xl mx-auto bg-emerald-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-emerald-200">
             <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Ready to Start Your <br/> Journey Today?</h2>
                <p className="text-lg text-emerald-100 mb-10 max-w-2xl mx-auto">Join 10,000+ agents who are growing their business with TharBnk.</p>
                <div className="flex justify-center">
                    <Link to="/register">
                      <button className="bg-white text-emerald-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl">
                         Apply Now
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

export default InsuranceAgent;