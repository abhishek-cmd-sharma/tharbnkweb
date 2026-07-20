import React from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaWallet,
  FaRupeeSign,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";
import { MdWorkspacePremium, MdTrendingUp } from "react-icons/md";

const WhyTharBnk = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const features = [
    {
      icon: <FaClock className="text-blue-600" />,
      title: "14+ Years of Trust",
      desc: "A legacy of reliability. We've been empowering Indian retailers since 2010 with stable high-end fintech solutions.",
      color: "bg-blue-50 border-blue-100",
    },
    {
      icon: <FaUsers className="text-indigo-600" />,
      title: "5 Lacs+ Active Users",
      desc: "Join India's largest network of empowered merchants. Our community grows stronger every day with users from every corner of India.",
      color: "bg-indigo-50 border-indigo-100",
    },
    {
      icon: <FaShieldAlt className="text-emerald-600" />,
      title: "Bank-Grade Security",
      desc: "Your data and money are protected by multi-layer encryption and real-time monitoring. 100% secure transactions every time.",
      color: "bg-emerald-50 border-emerald-100",
    },
    {
      icon: <FaRupeeSign className="text-amber-600" />,
      title: "Zero Joining Fee",
      desc: "Low barrier to entry, high returns. Start your own business without any heavy upfront investment and grow at your own pace.",
      color: "bg-amber-50 border-amber-100",
    },
    {
      icon: <MdWorkspacePremium className="text-rose-600" />,
      title: "Highest Commissions",
      desc: "Maximize your daily earnings with best-in-class commission structures on AEPS, recharges, and utility bill payments.",
      color: "bg-rose-50 border-rose-100",
    },
    {
      icon: <FaWallet className="text-blue-500" />,
      title: "All-in-One Wallet",
      desc: "Simplicity redefined. Manage 30+ services—from banking to travel—using a single unified wallet. No more juggling balances.",
    },
    {
        icon: <MdTrendingUp className="text-cyan-600" />,
        title: "Real-time Growth",
        desc: "Track your earnings and business performance instantly with our integrated dashboard and automated reporting tools.",
        color: "bg-cyan-50 border-cyan-100",
    }
  ];

  return (
    <section className="bg-white py-24 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-blue-100 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-indigo-100 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* ===== HEADING ===== */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-wider text-blue-600 uppercase bg-blue-50 rounded-full">
            The TharBnk Advantage
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0f172a] mb-6 leading-tight">
            Why Successful Retailers <br className="hidden md:block"/> Choose <span className="text-blue-600">TharBnk?</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-500 text-lg leading-relaxed">
            We provide more than just tools; we provide a complete ecosystem for your business to thrive in the digital age.
          </p>
        </motion.div>

        {/* ===== MAIN CONTENT GRID ===== */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Feature Column */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex-1 space-y-8 w-full"
          >
            {features.slice(0, 3).map((f, i) => (
              <FeatureCard key={i} {...f} variants={itemVariants} />
            ))}
          </motion.div>

          {/* Center Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex-1 flex justify-center py-10"
          >
            <div className="relative group">
               {/* Glow effect behind image */}
               <div className="absolute inset-0 bg-blue-400 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
               <img 
                src="/app_mockup.png" 
                alt="TharBnk App Mockup" 
                className="w-full max-w-[320px] md:max-w-[420px] h-auto relative z-10 drop-shadow-2xl transition-transform duration-700 group-hover:scale-105"
                onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} 
               />
            </div>
          </motion.div>

          {/* Right Feature Column */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex-1 space-y-8 w-full"
          >
            {features.slice(3, 6).map((f, i) => (
              <FeatureCard key={i} {...f} variants={itemVariants} isRight={true} />
            ))}
          </motion.div>

        </div>
        
        {/* Bottom Banner */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-24 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center shadow-2xl shadow-blue-200"
        >
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Start Your Journey with TharBnk Today</h3>
            <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-lg">
                Join 500,000+ business owners who are increasing their income every day. No setup fees, just pure growth.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button 
                  onClick={() => window.location.href='/login'}
                  className="px-8 py-4 bg-white text-blue-700 font-bold rounded-2xl hover:bg-blue-50 transition shadow-lg text-lg ring-4 ring-white/10"
                >
                    Get Started Free
                </button>
                <button 
                  onClick={() => window.location.href='/contact'}
                  className="px-8 py-4 bg-blue-500/30 text-white font-bold rounded-2xl border border-white/20 hover:bg-blue-500/50 transition backdrop-blur-sm text-lg"
                >
                    Contact Sales
                </button>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon, title, desc, variants, isRight = false }) => (
  <motion.div 
    variants={variants}
    whileHover={{ y: -5, scale: 1.02 }}
    className={`group p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 cursor-pointer flex gap-5 ${isRight ? 'flex-row' : 'flex-row'}`}
  >
    <div className="w-16 h-16 flex-shrink-0 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
      {icon}
    </div>
    <div>
      <h3 className="text-xl font-bold text-[#1e293b] mb-2 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>
      <p className="text-gray-500 text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  </motion.div>
);

export default WhyTharBnk;
