import React from "react";
import { Link } from "react-router-dom";

/* ICONS */
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaStar,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  User,
  Phone,
  MapPin,
  Store,
  Users,
  IndianRupee,
  ChevronRight,
} from "lucide-react";

/* IMAGES - Replace with your actual paths */
import googlePlay from "../img/googlePlay.png";
import mobileApp1 from "../img/2.jpg"; 
import mobileApp2 from "../img/3.jpg"; 
import advertisingImg from "../img/Advertising-Agency.jpg"; // The background image with the two men
import TharBnkLogo from "../img/thar-bnk-transparent.png";

const Footer = () => {
  return (
    <div className="font-sans text-slate-900">
      {/* ================= APP DOWNLOAD SECTION ================= */}
      <section className="bg-white py-16 lg:py-24 overflow-x-hidden">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT */}
          <div className="space-y-8 text-center lg:text-left">
            <div>
              <h2 className="text-4xl font-bold text-slate-800 mb-4 leading-tight">
                Download TharBnk application from <br />
                <span className="text-blue-600">Google Play Store</span>
              </h2>
              <p className="text-gray-500 text-lg max-w-lg mx-auto lg:mx-0">
                Signup and create your account. In 48 hours you can start your
                own business and increase your income.
              </p>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-8">
              <img
                src={googlePlay}
                alt="Get it on Google Play"
                className="h-14 cursor-pointer hover:opacity-80 transition" onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />

              <div className="flex items-center gap-4 border-l pl-8 border-gray-200">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="font-bold text-xl">5 Lakh+</p>
                  <p className="text-gray-500 text-sm">Happy Retailers</p>
                </div>
              </div>

              <div className="border-l pl-8 border-gray-200">
                <p className="font-bold text-xl">4.8/5</p>
                <div className="flex text-orange-400 mt-1">
                  {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT - Double Mobile Mockups */}
          <div className="relative flex justify-center items-center h-full min-h-[450px]">
            <div className="absolute w-96 h-96 bg-blue-50 rounded-full blur-3xl -z-10"></div>
            
            {/* First Image (Left/Back) */}
            <img
              src={mobileApp1}
              alt="TharBnk Banking App"
              className="absolute left-0 lg:-left-10 w-2/3 max-w-[280px] drop-shadow-2xl rounded-3xl border-4 border-gray-800 transform -rotate-6 hover:rotate-0 hover:z-20 transition duration-500" 
              onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} 
            />

            {/* Second Image (Right/Front) */}
            <img
              src={mobileApp2}
              alt="TharBnk Utility App"
              className="absolute right-0 lg:-right-4 top-12 w-2/3 max-w-[280px] drop-shadow-2xl rounded-3xl border-4 border-gray-800 transform rotate-6 hover:rotate-0 hover:z-20 transition duration-500 z-10" 
              onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} 
            />
          </div>

        </div>
      </section>


      {/* ================= LEAD FORM & STATS SECTION ================= */}
      <section
        className="relative py-20 lg:py-32 bg-cover bg-fixed bg-center text-white"
        style={{ backgroundImage: `url(${advertisingImg})` }}
      >
        <div className="absolute inset-0 bg-blue-900/80 mix-blend-multiply"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* FORM CARD */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-2xl shadow-2xl text-slate-800">
              <h3 className="text-2xl font-bold mb-6 text-center lg:text-left">
                Fill the Form to <span className="text-blue-600">Get Started!</span>
              </h3>
              <form className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    placeholder="Enter Your Name"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    placeholder="Enter Mobile Number (Without +91)"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                <Link to="/register"><button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95">
                  Generate OTP
                </button></Link>
              </form>
            </div>
          </div>

          {/* CONTENT & STATS */}
          <div className="lg:col-span-8">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Join TharBnk Today, Become <br /> Digital Banker of Your Area!
            </h2>
            <p className="text-blue-100 text-lg mb-12 max-w-2xl leading-relaxed">
              Become a part of the fastest growing network of Independent Business Owners and become financially independent.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatCard icon={<MapPin size={32} />} count="700+" label="Districts Covered" />
              <StatCard icon={<Store size={32} />} count="5Lacs+" label="Retail Touch Points" />
              <StatCard icon={<Users size={32} />} count="15Lacs+" label="Monthly Unique Customers" />
              <StatCard icon={<IndianRupee size={32} />} count="40Cr+" label="Daily Transaction Volume" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#111827] text-gray-400 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* ABOUT */}
          <div className="space-y-6">
            <div className="flex items-center">
              <img
                src={TharBnkLogo}
                alt="TharBnk"
                className="h-[48px] md:h-[56px] w-auto object-contain drop-shadow-md brightness-[1.2] contrast-[1.15] transition-all duration-300"
                onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }}
              />
            </div>
            <p className="text-sm leading-relaxed">
              TharBnk is a leading service provider for Aadhaar-based payments, money transfers, and digital financial solutions. We offer a wide range of banking and utility services, including mobile recharges, bill payments, and travel bookings.
            </p>
            <div className="flex gap-3">
              <SocialIcon icon={<FaFacebookF size={14} />} link="https://www.facebook.com/TharBnk" />
              <SocialIcon icon={<FaLinkedinIn size={14} />} />
              <SocialIcon icon={<FaInstagram size={14} />} link="https://www.instagram.com/tharbnk" />
              <SocialIcon icon={<FaYoutube size={14} />} link="https://www.youtube.com/@TharBnk" />
              <SocialIcon icon={<FaXTwitter size={14} />} link="https://x.com/tharbnk" />
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="grid grid-cols-1 gap-3 text-sm">
              {[
                { name: "AEPS Registration", path: "/aeps" },
                { name: "Aadhaar ATM", path: "/aadhar-pay" },
                { name: "Micro ATM Machine", path: "/micro-atm" },
                { name: "Utility Bill Payment & Recharge", path: "/bill-payment" },
                { name: "DTH Recharge", path: "/dth" },
                { name: "Money Transfer Business", path: "/money-transfer" },
                { name: "Insurance Agent or Adviser", path: "/health-insurance" },
                { name: "IRCTC Agent Registration", path: "/irctc" },
                { name: "Bus Ticketing Agent", path: "/bus-ticket" },
                { name: "Courier Service Point", path: "/courier" },
                { name: "Solar Panel Installation", path: "/solar" },
                { name: "Banking Services", path: "/banking-services" },
                { name: "EMI & Cash Collection", path: "/emi-collection" },
                { name: "Digital Gold Seller", path: "/digital-gold" },
                { name: "Gift Card Seller", path: "/gift-card" },
                { name: "PAN Card Agent Registration", path: "/pan-card" }
              ].map((item) => (
                <li key={item.name} className="hover:text-blue-400 cursor-pointer transition">
                  <Link to={item.path} className="flex items-center gap-2">
                    <ChevronRight size={14} className="text-blue-500" /> {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* QUICK LINKS & LEGAL */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm mb-8">
              {[
                { name: "About us", path: "/about" },
                { name: "TharBnk Retailer", path: "/TharBnkRetailer" },
                { name: "TharBnk Distributor", path: "/TharBnk-distributor" },
                { name: "White Label Partner", path: "/Whitelabel" },
                { name: "API Partner", path: "/Apipage" },
                { name: "Blog", path: "/blog" },
                { name: "Contact Us", path: "/contact" }
              ].map(link => (
                <li key={link.name} className="hover:text-blue-400 cursor-pointer transition">
                  <Link to={link.path} className="flex items-center gap-2">
                    <ChevronRight size={14} className="text-blue-500" /> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-white font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-blue-400 cursor-pointer transition">
                <Link to="/terms-conditions">› Terms & Conditions</Link>
              </li>
              <li className="hover:text-blue-400 cursor-pointer transition">
                <Link to="/privacy-policy">› Privacy Policy</Link>
              </li>
              <li className="hover:text-blue-400 cursor-pointer transition">
                <Link to="/refund-policy">› Refund Policy</Link>
              </li>
              <li className="hover:text-blue-400 cursor-pointer transition">
                <Link to="/delete-account">› Delete Account</Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="space-y-6">
            <h4 className="text-white font-bold text-lg mb-6">Address</h4>
            <div className="flex gap-4">
              <MapPin className="text-blue-500 shrink-0" size={20} />
              <p className="text-sm">
                TharTax Fintech Pvt. Ltd. <br />
                Khasra No. 1589/344, Sobhala Darshan, <br />
                Sedwa, Barmer- 344706, <br />
                Rajasthan
              </p>
            </div>
            <div className="space-y-4">
              <a href="tel:8440000877" className="flex items-center gap-4 hover:text-blue-400 transition">
                <FaPhoneAlt className="text-blue-500" /> 8440000877
              </a>
              <a href="mailto:support@tharbnk.com" className="flex items-center gap-4 hover:text-blue-400 transition">
                <FaEnvelope className="text-blue-500" /> support@tharbnk.com
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-800 text-center text-xs tracking-wider uppercase">
          © 2026 TharBnk | TharTax Fintech Pvt. Ltd. | All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

/* ================= HELPER COMPONENTS ================= */

const StatCard = ({ icon, count, label }) => (
  <div className="group cursor-default">
    <div className="text-blue-400 mb-3 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h4 className="text-2xl font-bold text-white">{count}</h4>
    <p className="text-blue-200 text-xs font-medium uppercase tracking-wide opacity-80">{label}</p>
  </div>
);

const SocialIcon = ({ icon, link }) => (
  <a href={link || "#"} target="_blank" rel="noopener noreferrer" className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-800 hover:bg-blue-600 text-white transition-colors duration-300 cursor-pointer">
    {icon}
  </a>
);

export default Footer;