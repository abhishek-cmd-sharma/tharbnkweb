import { Link } from "react-router-dom";
import React from "react";
import {
  FaCheckCircle,
  FaStore,
  FaUsers,
  FaCogs,
  FaNetworkWired,
  FaArrowRight,
} from "react-icons/fa";
import googlePlay from "../img/googlePlay.png";
import { FaMapMarkedAlt, FaMoneyBillWave, FaUserCheck } from "react-icons/fa";

const TharBnkOpportunities = () => {
  return (
    <div className="w-full bg-white text-gray-800 px-4 md:px-10 lg:px-20">

      {/* ================= HEADER ================= */}
      <div className="text-center py-14 max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-semibold">
          TharBnk <span className="text-blue-600">Business Opportunities</span>
        </h2>
        <p className="text-sm md:text-base text-gray-500 mt-3">
          Our unique platform has exciting business opportunity for everyone,
          be it retailer, distributor, API or Whitelable partner!
        </p>
      </div>

      {/* ================= RETAILER ================= */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 py-14 items-center">
        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FaStore className="text-blue-600" />
            Become A TharBnk Retailer
          </h3>

          <p className="text-sm text-gray-600 mb-5 leading-relaxed">
            More than 1 lac retailers across India have joined TharBnk and offer
            financial and digital commerce services to their customers and earn
            commission.
          </p>

          <ul className="space-y-3 text-sm text-gray-700">
            {[
              "Become Administrator & Earn Up To ₹50,000 every month",
              "Completely Free Zero Charge Activation of All Services",
              "Earn Real Time Commission on Every Transaction",
              "One Android Application with All Services",
              "100% Advanced & Secured Platform",
              "Complete Reports & Dedicated Support Team",
            ].map((item, index) => (
              <li key={index} className="flex gap-2 items-start">
                <FaCheckCircle className="text-green-500 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex gap-4 mt-7">
             <Link to="/register"><button className="bg-blue-600 text-white px-6 py-2 rounded-md text-sm flex items-center gap-2 hover:bg-blue-700">
    Join Now <FaArrowRight />
  </button></Link>

  <Link to="/register"><button className="border px-5 py-2 rounded-md text-sm hover:bg-gray-50 flex items-center justify-center">
    <img
      src={googlePlay}
      alt="Google Play"
      className="w-32" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
  </button></Link>

          </div>
        </div>

        <div className="flex justify-center">
          <img src="/retailer_graphic.png" alt="Retailer" className="w-full max-w-2xl object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-500 brightness-105" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
        </div>
      </div>

      {/* ================= DISTRIBUTOR ================= */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 py-16 items-center">
        <div className="flex justify-center order-2 md:order-1">
          <img src="/distributor_graphic.png" alt="Distributor" className="w-full max-w-2xl object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-500 brightness-105" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
        </div>

        <div className="order-1 md:order-2">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FaUsers className="text-blue-600" />
            Become A TharBnk Distributor
          </h3>

          <p className="text-sm text-gray-600 mb-5 leading-relaxed">
            Perfect platform for those having or building a retail network.
            Earn commission on every transaction done by your retailers.
          </p>

          <ul className="space-y-3 text-sm text-gray-700">
            {[
              "No Limitation on Number of Retailers",
              "Different Categories of Retailers",
              "Real Time Commission",
              "Advanced Backoffice & Reports",
              "Marketing Support for Growth",
            ].map((item, index) => (
              <li key={index} className="flex gap-2">
                <FaCheckCircle className="text-green-500 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link to="/contact"><button className="bg-blue-600 text-white px-6 py-2 rounded-md text-sm mt-7 flex items-center gap-2 hover:bg-blue-700">
            Enquire Now <FaArrowRight />
          </button></Link>
        </div>
      </div>

      {/* ================= API & WHITE LABEL ================= */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 py-16 items-center">
        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FaCogs className="text-blue-600" />
            API & Whitelabel Partnership
          </h3>

          <p className="text-sm text-gray-600 mb-5 leading-relaxed">
            Create your own brand using TharBnk APIs or Whitelabel model and
            launch business quickly with full backend support.
          </p>

          <ul className="space-y-3 text-sm text-gray-700">
            {[
              "Unlimited Distributors & Retailers",
              "Comprehensive Business Backoffice",
              "Real Time Commission System",
              "Custom Deal Management",
              "Corporate Branding Support",
            ].map((item, index) => (
              <li key={index} className="flex gap-2">
                <FaCheckCircle className="text-green-500 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link to="/contact"><button className="bg-blue-600 text-white px-6 py-2 rounded-md text-sm mt-7 flex items-center gap-2 hover:bg-blue-700">
            Enquire Now <FaArrowRight />
          </button></Link>
        </div>

        <div className="flex justify-center">
          <img src="/api_graphic.png" alt="API Partner" className="w-full max-w-2xl object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-500 brightness-105" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
        </div>
      </div>

      {/* ================= GROWTH JOURNEY ================= */}
      {/* ================= GROWTH JOURNEY ================= */}
<div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-gray-50 py-16">

  {/* Heading */}
  <div className="text-center mb-12 px-4">
    <h3 className="text-xl md:text-2xl font-semibold flex justify-center items-center gap-2">
      <FaNetworkWired className="text-blue-600" />
      Our Growth Journey
    </h3>
    <p className="text-sm md:text-base text-gray-500 mt-3 max-w-3xl mx-auto">
      TharBnk has spread across India and processes 1 lac+ transactions daily.
    </p>
  </div>

  {/* Cards */}
  <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6 text-center">

    {/* Districts */}
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
      <FaMapMarkedAlt className="text-3xl text-blue-600 mx-auto mb-3" />
      <h4 className="text-2xl font-bold text-gray-800">700+</h4>
      <p className="text-sm text-gray-600 mt-1">Districts Covered</p>
    </div>

    {/* Retail Touch Points */}
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
      <FaUsers className="text-3xl text-blue-600 mx-auto mb-3" />
      <h4 className="text-2xl font-bold text-gray-800">5 Lacs+</h4>
      <p className="text-sm text-gray-600 mt-1">Retail Touch Points</p>
    </div>

    {/* Daily Volume */}
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
      <FaMoneyBillWave className="text-3xl text-blue-600 mx-auto mb-3" />
      <h4 className="text-2xl font-bold text-gray-800">40 Cr+</h4>
      <p className="text-sm text-gray-600 mt-1">Daily Transaction Volume</p>
    </div>

    {/* Customers */}
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
      <FaUserCheck className="text-3xl text-blue-600 mx-auto mb-3" />
      <h4 className="text-2xl font-bold text-gray-800">15 Lacs+</h4>
      <p className="text-sm text-gray-600 mt-1">Monthly Unique Customers</p>
    </div>

  </div>
</div>

    </div>
  );
};

export default TharBnkOpportunities;
