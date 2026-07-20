import { Link } from "react-router-dom";
import React from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageSquare, 
  ChevronRight,
  Building2,
  Clock
} from "lucide-react";

const Contact = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SECTION - PREMIUM SUPPORT */}
      <section className="relative bg-slate-900 pt-24 pb-32 md:pt-40 md:pb-48 overflow-hidden text-center">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -right-24 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-blue-400 uppercase bg-blue-400/10 px-6 py-2.5 rounded-full mb-10 border border-blue-400/20">
            <span>Customer Core</span>
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
            <span className="text-slate-300">Global Assistance</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter leading-tight">
            Let’s Scale Your <br/> <span className="text-blue-500">Business Success.</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed italic">
            "Direct access to elite fintech support. Our team is architecting the next generation of digital inclusion."
          </p>
        </div>
      </section>

      {/* STRATEGIC CONTACT CHANNELS - OVERLAP GRID */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 -mt-24 pb-32 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* QUICK CHANNELS */}
          <div className="space-y-8">
            {[
              { t: "Elite Support", d: "support@tharbnk.com", i: <Mail size={24}/>, c: "blue" },
              { t: "Direct Hotline", d: "8440000877", i: <Phone size={24}/>, c: "emerald" },
              { t: "Operational Hours", d: "24/7 Global Access", i: <Clock size={24}/>, c: "amber" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 group hover:border-blue-200 transition-all duration-500">
                 <div className={`w-14 h-14 bg-${item.c}-50 text-${item.c}-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    {item.i}
                 </div>
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{item.t}</h4>
                 <p className="text-lg font-black text-slate-900 tracking-tight">{item.d}</p>
              </div>
            ))}

            <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white shadow-3xl relative overflow-hidden">
               <div className="relative z-10">
                  <h3 className="text-2xl font-black mb-4">Partner Desk</h3>
                  <p className="text-slate-400 text-sm mb-8 leading-relaxed italic">"Join India's fastest growing B2B fintech ecosystem."</p>
                  <Link to="/register">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all w-full flex items-center justify-center gap-2">
                       Apply Now <ChevronRight size={18} />
                    </button>
                  </Link>
               </div>
               <div className="absolute bottom-0 right-0 -mb-10 -mr-10 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl"></div>
            </div>
          </div>

          {/* INQUIRY FORM */}
          <div className="lg:col-span-2 bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 p-10 md:p-16 border border-slate-50">
             <div className="flex items-center gap-4 mb-12">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-sm">
                   <MessageSquare size={28} />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Direct Inquiry</h2>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Response time: &lt; 2 Hours</p>
                </div>
             </div>

             <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                     <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Identity Name</label>
                     <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 transition-all outline-none font-bold" />
                  </div>
                  <div className="space-y-3">
                     <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Professional Email</label>
                     <input type="email" placeholder="john@enterprise.com" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 transition-all outline-none font-bold" />
                  </div>
               </div>
               <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Contact Reference</label>
                  <input type="text" placeholder="+91 00000 00000" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 transition-all outline-none font-bold" />
               </div>
               <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Detail Inquiry</label>
                  <textarea rows="4" placeholder="How can our infrastructure serve your vision?" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-600 transition-all outline-none font-bold italic" />
               </div>
               <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[1.5rem] transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-3 uppercase tracking-widest text-sm">
                  Transmit Request <Send size={18} />
               </button>
             </form>
          </div>

        </div>
      </section>

      {/* CORPORATE PRESENCE - STANDARDIZED */}
      <section className="bg-white py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
               <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">Global <span className="text-blue-600">Footprint.</span></h2>
               <p className="text-lg text-slate-500 mt-4 leading-relaxed font-medium">Headquartered in the heart of Rajasthan, serving the soul of India.</p>
            </div>
            <div className="hidden md:flex items-center gap-4">
               <div className="w-16 h-1 bg-blue-600 rounded-full"></div>
               <Building2 size={32} className="text-slate-200" />
            </div>
          </div>

          <div className="group bg-slate-50 rounded-[3.5rem] overflow-hidden border border-slate-100 hover:shadow-3xl transition-all duration-700 grid lg:grid-cols-5 gap-0">
             <div className="lg:col-span-2 p-12 md:p-20 flex flex-col justify-center bg-white relative">
                <div className="inline-flex items-center gap-3 text-blue-600 font-black text-[10px] uppercase tracking-widest mb-10">
                   <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                      <MapPin size={18} />
                   </div>
                   Corporate Headquarters
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-6 tracking-tight">Barmer, Rajasthan</h3>
                <p className="text-lg text-slate-500 leading-relaxed mb-10 italic">
                   TharTax Fintech Pvt. Ltd., <br />
                   Khasra No. 1589/344, Sobhala Darshan, Sedwa, <br />
                   Barmer- 344706, Rajasthan
                </p>
                <a href="https://www.google.com/maps/search/?api=1&query=Sedwa+Barmer" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-4 font-black text-slate-900 group-hover:text-blue-600 transition-all uppercase tracking-widest text-xs">
                   Launch Navigation <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </a>
             </div>
             <div className="lg:col-span-3 h-[400px] lg:h-auto overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 opacity-80 hover:opacity-100">
                <iframe
                  title="HQ Location"
                  className="w-full h-full border-none"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57810.907147578146!2d71.20748499999999!3d25.095710049999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3944fde25424a513%3A0xfb6e5cc8a4609247!2sShobhala%20Darsan%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1774599142127!5m2!1sen!2sin"
                  loading="lazy"
                />
             </div>
          </div>
        </div>
      </section>

      {/* FINAL TRUST BAR */}
      <section className="bg-slate-50 py-16 border-t border-slate-100">
         <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-12 opacity-40 grayscale">
            <h4 className="text-xl font-black text-slate-900 tracking-tighter">Unified Secure Infrastructure</h4>
            <div className="flex gap-12 items-center font-black text-[10px] uppercase tracking-[0.3em]">
               <span>NPCI Compliant</span>
               <span>UIDAI Secure</span>
               <span>ISO Certified</span>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Contact;