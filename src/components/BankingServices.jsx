import React from "react";
import { Link } from "react-router-dom";
import { 
  Building2, 
  Smartphone, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  CreditCard
} from "lucide-react";

const BankingServices = () => {
  return (
    <div className="w-full bg-white font-sans text-slate-900">
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-blue-700 uppercase bg-blue-50 rounded-full">
            The Digital Banking Revolution
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.1] mb-8">
            Empower Your Customers with <span className="text-blue-600">Instant Accounts</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed mb-10">
            Join the digital banking era. Facilitate instant bank account openings, 
            zero-balance savings accounts, and comprehensive banking services 
            at your shop. Become a certified banking partner today.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/register">
              <button className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                Become a Banking Agent
              </button>
            </Link>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative">
          <div className="absolute -inset-4 bg-blue-100 rounded-[3rem] blur-3xl opacity-30"></div>
          <img
            src="/Account Opening.png"
            alt="TharBnk Banking Services"
            className="relative z-10 w-full h-auto max-w-lg mx-auto rounded-[2rem] transform hover:scale-105 transition-all duration-700 shadow-2xl" 
          />
        </div>
      </section>

      {/* CORE BANKING PILLARS */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Banking Ecosystem</h2>
            <p className="text-xl text-slate-500 max-w-3xl mx-auto">
              We provide a robust suite of banking services designed to bring the traditional 
              bank branch experience directly to your neighborhood shop.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Zero Balance Accounts",
                desc: "Open fully functional savings accounts with no minimum balance requirements for your customers.",
                icon: <Building2 className="w-10 h-10" />,
                color: "text-blue-600",
                bg: "bg-blue-50"
              },
              {
                title: "Instant Video KYC",
                desc: "Complete account verification in real-time using our proprietary, legal video-call bridge.",
                icon: <Smartphone className="w-10 h-10" />,
                color: "text-emerald-600",
                bg: "bg-emerald-50"
              },
              {
                title: "Debit Card Issuance",
                desc: "Facilitate physical and virtual debit card requests for every newly opened account.",
                icon: <CreditCard className="w-10 h-10" />,
                color: "text-purple-600",
                bg: "bg-purple-50"
              }
            ].map((pillar, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                <div className={`${pillar.bg} ${pillar.color} w-20 h-20 rounded-3xl flex items-center justify-center mb-8`}>
                  {pillar.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                <p className="text-slate-500 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RETAILER BENEFITS */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-8 leading-tight">Scale Your Business with <span className="text-blue-600">Premium Commissions</span></h2>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              Every account you open isn't just a service; it's a long-term revenue stream for your business. 
              TharBnk offers industry-leading payouts for digital account openings.
            </p>
            <div className="space-y-8">
              {[
                { title: "Highest Sourcing Margin", desc: "Earn up to ₹250 per account opened across multiple bank partners.", icon: <TrendingUp className="text-blue-600" /> },
                { title: "Instant Wallet Payout", desc: "Commissions are credited to your merchant wallet the moment the account is verified.", icon: <Zap className="text-orange-600" /> },
                { title: "NPCI & Bank Compliant", desc: "Our processes are fully authorized by NPCI and various major Indian banks.", icon: <ShieldCheck className="text-emerald-600" /> }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-1">{item.title}</h4>
                    <p className="text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-slate-900 p-12 rounded-[3.5rem] text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full"></div>
            <h3 className="text-3xl font-bold mb-10">Retailer FAQ</h3>
            <div className="space-y-8">
              <div>
                <p className="font-bold text-blue-400 mb-2">How much time does it take to open an account?</p>
                <p className="text-slate-400">The entire process, including digital KYC, takes less than 15 minutes.</p>
              </div>
              <div>
                <p className="font-bold text-blue-400 mb-2">Is there any maintenance cost for the customer?</p>
                <p className="text-slate-400">We prioritize zero-balance accounts which have no monthly maintenance requirements.</p>
              </div>
              <div>
                <p className="font-bold text-blue-400 mb-2">Can I open accounts for multiple banks?</p>
                <p className="text-slate-400">Yes, our unified portal allows you to choose from top-tier private and government banks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-blue-600 py-24">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl font-extrabold mb-8">Ready to Professionalize Your Outlet?</h2>
          <p className="text-xl text-blue-100 mb-12">Join the TharBnk network and start providing premium banking services instantly.</p>
          <Link to="/register">
            <button className="px-16 py-6 bg-white text-blue-600 rounded-2xl font-bold text-xl hover:bg-blue-50 transition-all shadow-2xl">
              Register Now as Merchant
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default BankingServices;
