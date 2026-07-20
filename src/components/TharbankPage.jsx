import React from "react";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  Smartphone, 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Headset, 
  Wallet, 
  Layers,
  ArrowRight,
  Plus
} from "lucide-react";

const TharbankPage = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="w-full bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-white pt-16 pb-24">
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />
        
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div {...fadeIn}>
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-blue-600 uppercase bg-blue-50 rounded-full">
              Powering Digital Bharat
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6">
              Utility Bill Payment <span className="text-blue-600">& Recharge</span>
            </h1>
            <p className="text-xl font-medium text-slate-700 mb-6">
              Highest commission rates on all utility bill payments & mobile recharges.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed mb-8 max-w-xl">
              Multiply your income using the Tharbank portal. Empower your shop with 
              Electricity, Gas, and DTH services to attract more customers and earn on every transaction.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg shadow-blue-200">
                Join as Retailer
              </button>
              <button className="bg-white border-2 border-slate-200 hover:border-blue-600 text-slate-700 px-8 py-4 rounded-xl font-bold transition-all">
                View Commission Chart
              </button>
            </div>
          </motion.div>

          {/* Right Card with Animation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-blue-400 rounded-full blur-xl opacity-20 animate-pulse"></div>
                <img
                  src="https://i.imgur.com/Z6Jc8kI.png"
                  alt="Retailer"
                  className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg relative z-10"
                />
              </div>
              <div className="text-xs font-bold bg-green-100 text-green-700 px-4 py-1 rounded-full mb-4">
                TRUSTED BY 1M+ AGENTS
              </div>
              <h3 className="text-2xl font-bold mb-2 text-slate-800 uppercase">Start Your Business Today</h3>
              <p className="text-slate-500 mb-6 font-medium">100% Paperless Registration Process</p>
              <div className="w-full h-px bg-slate-100 mb-6" />
              <p className="text-blue-600 font-bold text-lg italic">"Earn Up to ₹50K Monthly"</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= WHY Tharbank (GRID) ================= */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Tharbank is the Industry Leader</h2>
          <p className="text-slate-500">We provide the tools; you provide the service. Together we build a more connected India.</p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { title: "Highest Commission", desc: "Industry-leading margins on every single transaction.", icon: <Wallet className="w-6 h-6" /> },
            { title: "Real-time Credit", desc: "Commission hits your wallet instantly. No waiting period.", icon: <Zap className="w-6 h-6" /> },
            { title: "99.9% Success", desc: "Reliable transactions powered by advanced backend tech.", icon: <TrendingUp className="w-6 h-6" /> },
            { title: "24/7 Support", desc: "Our dedicated experts are always a phone call away.", icon: <Headset className="w-6 h-6" /> },
            { title: "B2B Portal", desc: "Professional dashboard to track every penny earned.", icon: <Layers className="w-6 h-6" /> },
            { title: "Unified App", desc: "Recharge, AEPS, and Bills all in one single app.", icon: <Smartphone className="w-6 h-6" /> },
            { title: "Secure Platform", desc: "Bank-grade security for all your financial data.", icon: <ShieldCheck className="w-6 h-6" /> },
            { title: "Easy Onboarding", desc: "Start your business in less than 5 minutes.", icon: <CheckCircle2 className="w-6 h-6" /> },
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={fadeIn}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg mb-2 text-slate-800">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ================= UPPCL SECTION ================= */}
      <section className="bg-slate-900 text-white py-24 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">UPPCL Online Bill Payment</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Serving Uttar Pradesh has never been easier. Use our BBPS integrated platform to pay 
              electricity bills for all major zones.
            </p>
            <div className="space-y-4">
              {["Dakshinanchal", "Madhyanchal", "Paschimanchal", "Purvanchal"].map((zone) => (
                <div key={zone} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-blue-400" />
                  </div>
                  <span className="text-slate-300 font-medium">{zone} Vidyut Vitran Nigam</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <img src="https://i.imgur.com/QZ6zKzH.png" alt="UPPCL" className="w-16 h-16 bg-white rounded-xl p-2" />
              <div>
                <h3 className="text-xl font-bold tracking-tight">Agent Earnings</h3>
                <p className="text-blue-400 text-sm">UPPCL Special Slab</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-6 rounded-2xl">
                <p className="text-xs text-slate-400 uppercase mb-1">Up to ₹4,000</p>
                <p className="text-3xl font-bold text-white">₹15 <span className="text-sm font-normal text-slate-400">Fixed</span></p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl">
                <p className="text-xs text-slate-400 uppercase mb-1">Above ₹4,000</p>
                <p className="text-3xl font-bold text-white">0.30%</p>
              </div>
            </div>
            <button className="w-full mt-8 bg-blue-600 py-4 rounded-xl font-bold hover:bg-blue-500 transition-all flex items-center justify-center gap-2">
              Start Paying Bills <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="max-w-4xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-16">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            { q: "Which app gives the highest commission?", a: "Tharbank offers a complete package with the highest recharge commissions, ongoing rewards, and a unified platform for over 30+ services." },
            { q: "What is the commission for mobile recharge?", a: "Commissions vary from 1% to 5%. For example, Jio is up to 3%, Tata Sky is up to 4.5%, and Airtel is up to 5%." },
            { q: "Is the registration free?", a: "Yes, we offer 100% free registration for retail agents to start their business journey." },
            { q: "Is it safe to use Tharbank?", a: "Absolutely. We are integrated with BBPS and use bank-grade encryption to ensure every transaction is secure." }
          ].map((faq, i) => (
            <motion.details 
              key={i}
              className="group bg-white rounded-2xl border border-slate-200 shadow-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-bold text-slate-800">{faq.q}</span>
                <span className="transition-transform group-open:rotate-45 text-blue-600">
                  <Plus className="w-5 h-5" />
                </span>
              </summary>
              <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                {faq.a}
              </div>
            </motion.details>
          ))}
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[2rem] p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Grow Your Business?</h2>
            <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
              Join thousands of retailers who have transformed their shops into digital hubs. 
              Start earning today with 0% investment.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-white text-blue-700 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all">
                Register Now
              </button>
              <button className="bg-blue-800/40 backdrop-blur-sm border border-blue-400 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-800/60 transition-all">
                Contact Sales
              </button>
            </div>
          </div>
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.2)_0%,transparent_50%)]" />
        </div>
      </section>

    </div>
  );
};

export default TharbankPage;