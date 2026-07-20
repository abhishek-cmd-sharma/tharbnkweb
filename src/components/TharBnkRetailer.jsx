import { Link } from "react-router-dom";
import React from "react";
import {
  IndianRupee,
  Layers,
  Globe,
  ShieldCheck,
  Headphones,
  Download,
  UserPlus,
  UserCheck,
  Zap,
  ChevronRight
} from "lucide-react";

const benefits = [
  {
    icon: <UserCheck size={28} />,
    title: "Instant and Easy KYC",
    desc: "Start your business instantly with our fast & easy KYC process",
  },
  {
    icon: <IndianRupee size={28} />,
    title: "Highest Commission",
    desc: "TharBnk is known for offering the highest commission on AEPS",
  },
  {
    icon: <Layers size={28} />,
    title: "25+ Services",
    desc: "It is the most user-friendly app with over 25+ banking and utility services",
  },
  {
    icon: <Globe size={28} />,
    title: "10+ Languages",
    desc: "Our mobile application has 10+ languages to choose from",
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "100% Secure & Reliable",
    desc: "More than five lacs retailers trust TharBnk for daily transactions.",
  },
  {
    icon: <Headphones size={28} />,
    title: "Technical Support",
    desc: "Get support and training for any service in your language",
  },
];

const TharBnkRetailer = () => {
  return (
    <div className="w-full bg-white font-sans antialiased text-gray-800">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50 -skew-x-12 transform translate-x-1/2 z-0 hidden lg:block"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <h1 className="text-3xl lg:text-5xl font-bold text-blue-800 mb-4">
              TharBnk Retailer
            </h1>
            <h2 className="text-xl lg:text-2xl font-bold text-gray-900 leading-tight mb-6">
              Convert Your Shop into a Mini Bank & <br/> 
              <span className="text-blue-600">Become the Banker of Your Area!!!</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-xl">
              Start your business effortlessly with a TharBnk Retailer ID at zero investment 
              and offer services like AEPS cash withdrawal, micro ATM, IRCTC ticket booking, 
              bill payments, mobile/DTH recharge and a lot more.
            </p>
            <p className="italic font-bold text-blue-900 mb-8 border-l-4 border-blue-600 pl-4">
              Ab Kamai Hogi Jyada, TharBnk Ka Hai Wada!
            </p>
          </div>

          <div className="relative">
             {/* Placeholder for Hero Image from Screenshot 3 */}
            <div className="bg-blue-600 rounded-2xl p-4 shadow-2xl overflow-hidden">
                <div className="bg-white rounded-xl p-4 text-center">
                    <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Trusted by 10 Lakh+ Retailers</span>
                    <h3 className="text-xl font-black mt-4 text-blue-900">फ्री रिटेलर एजेंट रजिस्ट्रेशन</h3>
                    <p className="text-sm text-gray-500 font-medium">ACCESS 25+ SERVICES</p>
                    <img src="/retailer_graphic.png" alt="Retailer Agent" className="mx-auto mt-4 h-[550px] object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-700 brightness-105" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BLUE CTA BAR ================= */}
      <section className="bg-blue-600 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-8">
            Become a Retailer at Zero Cost – Start Free & Earn Up to ₹50,000 Per Month
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact"><button className="bg-blue-900 text-white px-8 py-3 rounded-md font-bold shadow-lg hover:bg-black transition-all">
              Enquire Now
            </button></Link>
            <Link to="/register"><button className="bg-white text-blue-700 px-8 py-3 rounded-md font-bold shadow-lg hover:bg-gray-100 transition-all">
              Calculate Income
            </button></Link>
          </div>
        </div>
      </section>

      {/* ================= BENEFITS SECTION ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Benefits of Becoming a TharBnk Retailer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition text-center group">
                <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-bold text-xl mb-3 text-gray-800">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHO CAN BECOME ================= */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    Who Can Become a TharBnk Retailer?
                </h2>
                <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                    <p>
                        Anyone who knows how to operate an Android phone or a computer can become a TharBnk Retailer. There's no need for any particular qualifications or technical skills.
                    </p>
                    <p>
                        Whether you are a shopkeeper, a student, or someone looking to start their own business, TharBnk provides an easy opportunity to earn. With a smartphone and a willingness to learn, you can offer your customers essential services like AEPS, micro ATM, bill payments, and more.
                    </p>
                </div>
            </div>
            <div className="flex justify-center">
                <img src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1000&auto=format&fit=crop" alt="Diverse Retailers" className="rounded-2xl shadow-lg" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
            </div>
        </div>
      </section>

      {/* ================= INVESTMENT INFO ================= */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Investment Required to Start TharBnk Retailer Business
            </h2>
            <p className="text-gray-600 text-lg">
                Becoming a TharBnk retailer is a unique business opportunity with <span className="text-blue-600 font-bold uppercase underline">no investment required</span>. You read that right: you can start this business at <span className="font-bold">zero cost</span>. You only need a mobile device, an internet connection, and the TharBnk app to start.
            </p>
        </div>
      </section>

      {/* ================= STEP BY STEP ================= */}
      <section className="py-20 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16">Simple Steps to Become a TharBnk Retailer</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Download size={32}/>, title: "Download App", text: "Download the TharBnk application from the Play Store." },
              { icon: <UserPlus size={32}/>, title: "Sign Up", text: "Sign up by entering your mobile number and verifying via OTP." },
              { icon: <UserCheck size={32}/>, title: "Complete E-KYC", text: "Provide Aadhaar & PAN details to quickly verify your identity." },
              { icon: <Zap size={32}/>, title: "Activate Services", text: "Select the services you want to offer and start earning." }
            ].map((step, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 mx-auto bg-white shadow-md rounded-full flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform border border-blue-100">
                  {step.icon}
                </div>
                <h4 className="font-bold text-lg mb-2">{step.title}</h4>
                <p className="text-sm text-gray-500 px-4">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICES DETAIL ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">One Retailer App 25+ Banking & Utility Services</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mt-4"></div>
          </div>

          {/* AEPS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <div>
              <h3 className="text-2xl font-bold text-blue-900 mb-6 uppercase tracking-tight">AEPS Retailer Services - Enabling Aadhaar-based Banking</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Provide cash withdrawal and deposit facilities using an Aadhaar number and fingerprint. It's a simple way to grow your income while helping your community with essential banking.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 inline-block">
                <p className="text-blue-900 font-bold text-xl">Earn ₹15,000 – ₹20,000 a month</p>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop" alt="AEPS Service" className="max-w-xl w-full transform hover:scale-105 transition-transform duration-700" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
            </div>
          </div>

          {/* DMT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <div className="lg:order-last">
              <h3 className="text-2xl font-bold text-blue-900 mb-6 uppercase tracking-tight">DMT Retailer Services - Easing Domestic Money Transfers</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Help customers make cash-to-bank transfers to any place in India. For each transaction, you earn a commission. Perfect for customers who don't have bank accounts.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 inline-block">
                <p className="text-blue-900 font-bold text-xl">Earn ₹5,000 – ₹15,000 a month</p>
              </div>
            </div>
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop" alt="DMT Service" className="w-full max-w-md mx-auto" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
          </div>

          {/* RECHARGE */}
          <div className="bg-gray-900 rounded-3xl p-8 lg:p-16 text-white grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div>
                <h3 className="text-2xl font-bold mb-6">Recharge Retailer Services – Meeting Communication Needs</h3>
                <div className="space-y-6">
                    <div className="border-b border-gray-700 pb-4">
                        <h4 className="text-blue-400 font-bold text-lg mb-2">Mobile Recharge</h4>
                        <p className="text-gray-400">Earn ₹3,000 - ₹8,000 monthly recharging Jio, Airtel, VI, and BSNL.</p>
                    </div>
                    <div className="pb-4">
                        <h4 className="text-blue-400 font-bold text-lg mb-2">DTH Recharge</h4>
                        <p className="text-gray-400">Earn up to ₹10,000 monthly for Tata Play, Airtel Digital TV, Dish TV, etc.</p>
                    </div>
                </div>
             </div>
             <div className="flex justify-center">
                <img src="https://images.unsplash.com/photo-1520121401995-928cb5cca245?q=80&w=1000&auto=format&fit=crop" alt="Recharge Success" className="max-w-xl transform hover:scale-105 transition-transform duration-700" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
             </div>
          </div>
        </div>
      </section>

      {/* ================= FAQs SECTION ================= */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16 underline decoration-blue-500 underline-offset-8">
            FAQs on TharBnk Retailer
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {[
              { q: "What is TharBnk Retailer?", a: "TharBnk Retailer allows you to transform your shop into a mini bank and offer essential services like AEPS cash withdrawal, micro ATM, bill payments, and more." },
              { q: "How can I start my TharBnk Retailer business?", a: "Download the app, sign up with your mobile number, complete e-KYC and activate services to start with zero investment." },
              { q: "What services can I offer?", a: "Over 25+ services including AEPS, DMT, Mobile/DTH recharges, insurance, and travel bookings." },
              { q: "How much can I earn?", a: "You can earn up to ₹50,000 monthly through commissions on every transaction." },
              { q: "Is there any investment required?", a: "No, you can start as a TharBnk Retailer with zero investment." },
              { q: "What devices do I need?", a: "Only a smartphone with internet access. For AEPS, you also need a fingerprint scanner." }
            ].map((faq, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1">
                    <ChevronRight className="text-blue-600" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">{faq.q}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <Link to="/contact"><button className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-blue-700 transition transform hover:-translate-y-1">
                Have More Questions? Contact Support
            </button></Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default TharBnkRetailer;