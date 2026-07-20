import { Link } from "react-router-dom";
import React from "react";
import { CheckCircle, Zap, ShieldCheck, Smartphone, Award, HelpCircle } from "lucide-react";

const PanAgent = () => {
  return (
    <section className="w-full bg-slate-50 text-gray-900 font-sans">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 to-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full uppercase tracking-wide">
              Official Partner
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              Start Your Own <span className="text-blue-600">PAN Card Agency</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Join NSDL & UTI through TharBnk. Earn up to <span className="font-bold text-slate-900">₹30,000/Month</span> by helping your community with digital financial services.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/register"><button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-blue-200 transform hover:-translate-y-0.5">
                Register as Agent
              </button></Link>
              <Link to="/register"><button className="px-8 py-4 bg-white border border-gray-200 hover:border-blue-600 text-gray-700 font-bold rounded-xl transition-all">
                Download Brochure
              </button></Link>
            </div>
          </div>

          {/* Right Card */}
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25"></div>
            <div className="relative bg-white border border-gray-100 rounded-2xl p-8 shadow-2xl">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Zap className="text-blue-600 fill-blue-600" size={24} />
                Agent Benefits
              </h2>
              <ul className="space-y-4 mb-8">
                {[
                  "Instant ID Activation",
                  "Commission up to ₹120 per PAN",
                  "Paperless e-KYC Process",
                  "New PAN & Corrections"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle className="text-green-500" size={20} /> {item}
                  </li>
                ))}
              </ul>
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-center">
                <p className="text-blue-700 font-bold text-lg uppercase tracking-wider">
                  Access 25+ Services Free
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Bar */}
      <div className="bg-blue-600 py-6">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-white text-lg md:text-xl font-medium">
            🚀 Free Retailer Registration – Start earning <span className="underline decoration-blue-300 font-bold">₹50K+ Monthly</span> from your shop
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Comprehensive PAN Solutions</h2>
          <p className="text-gray-600">Offer multiple variants of PAN services to meet every customer requirement through a single dashboard.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "New e-PAN Card",
              desc: "Digital-first PAN generation via e-KYC. No physical documents required. Delivery within hours.",
              icon: <Smartphone className="text-blue-600" />
            },
            {
              title: "Physical PAN Card",
              desc: "Apply for high-quality physical cards delivered securely to the customer's doorstep via speed post.",
              icon: <Award className="text-blue-600" />
            },
            {
              title: "PAN Card Correction",
              desc: "Seamlessly update names, DOB, signatures, or photos for existing cardholders with ease.",
              icon: <ShieldCheck className="text-blue-600" />
            }
          ].map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow group">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose TharBnk - Split Layout */}
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-8">Why Thousands of Agents <br /><span className="text-blue-400">Trust TharBnk</span></h2>
            <div className="space-y-6">
              {[
                { t: "Fast Activation", d: "Get your PAN Agency ID active within hours of KYC completion." },
                { t: "Unified Dashboard", d: "Manage UTI and NSDL services in one single, powerful interface." },
                { t: "Marketing Kits", d: "Free shop posters and digital banners to help you attract customers." },
                { t: "Real-time Payouts", d: "Your commission is credited instantly to your wallet upon application." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1"><CheckCircle size={18} className="text-blue-400" /></div>
                  <div>
                    <h4 className="font-bold text-lg">{item.t}</h4>
                    <p className="text-slate-400 text-sm">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center relative">
             <div className="absolute inset-0 bg-blue-500 rounded-full blur-[100px] opacity-20"></div>
             <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=1000&auto=format&fit=crop" alt="TharBnk Agent" className="relative z-10 w-full max-w-sm drop-shadow-2xl" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-5xl mx-auto px-6 py-24">
        <div className="flex items-center justify-center gap-3 mb-12">
          <HelpCircle className="text-blue-600" size={32} />
          <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          {[
            { q: "What is a PAN Card?", a: "The Income Tax Department issues a PAN card for banking, tax filing, and major financial transactions. Agents help customers apply for or update these cards." },
            { q: "Can I offer both UTI and NSDL?", a: "Yes, TharBnk provides a dual-integrated platform. You can process applications for both agencies through one wallet." },
            { q: "How much can I earn?", a: "Active agents typically earn between ₹20,000 to ₹30,000 per month based on their volume of new applications and corrections." },
            { q: "Is a physical office required?", a: "While having a shop (like a CSC or Cyber Cafe) helps with walk-ins, you can operate your PAN agency digitally as well." }
          ].map((faq, i) => (
            <div key={i} className="border-b border-gray-200 pb-6">
              <h4 className="text-lg font-bold mb-2 text-slate-800 tracking-tight">{faq.q}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Footer */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="bg-blue-600 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
           <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to scale your business?</h2>
              <p className="text-blue-100 mb-10 text-lg max-w-2xl mx-auto">
                Join 50,000+ digital retailers across India. Start your official NSDL PAN agency today with zero hidden costs.
              </p>
              <Link to="/register"><button className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl">
                Get Started Now
              </button></Link>
           </div>
           {/* Decorative circles */}
           <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-blue-500 rounded-full opacity-50"></div>
           <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-blue-700 rounded-full opacity-50"></div>
        </div>
      </div>
    </section>
  );
};

export default PanAgent;