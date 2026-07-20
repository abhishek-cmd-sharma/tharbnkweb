import React, { useState } from "react";
import { Link } from "react-router-dom";
const services = [
  "Aadhaar ATM",
  "Mini ATM",
  "Money Transfer",
  "Insurance",
  "Travel Services",
  "Account Opening",
  "Bill Payments",
  "Cash/Loan EMI",
  "Solar Installation",
  "Bike Insurance",
  "Car Insurance",
  "Health Insurance",
  "Hospicash",
  "Courier Point",
  "PAN Card Agent",
];

const serviceContent = {
  "Aadhaar ATM": {
    title: "Aadhaar ATM",
    desc:
      "Aadhaar ATM allows customers to withdraw cash using Aadhaar-based biometric authentication. Retailers earn commission on every transaction without needing a debit card.",
    path: "/aeps",
    img: "/AEPS.png"
  },
  "Mini ATM": {
    title: "Mini ATM",
    desc:
      "TharBnk Mini ATM is a solution for merchants who want to offer a cash withdrawal facility or collect payments through a debit or credit card. Use the micro-ATM machine to convert your store into an ATM and earn a commission on every cash withdrawal.",
    path: "/micro-atm",
    img: "/Micro ATM.png"
  },
  "Money Transfer": {
    title: "Money Transfer",
    desc:
      "Offer instant domestic money transfer services to customers using IMPS and NEFT. Enable secure and fast fund transfers and earn commission on every transaction.",
    path: "/money-transfer",
    img: "/Money Transfer.png"
  },
  Insurance: {
    title: "Insurance",
    desc:
      "Provide insurance services including health, life, and general insurance policies. Help customers secure their future while earning attractive commissions.",
    path: "/health-insurance",
    img: "/insurance.png"
  },
  "Travel Services": {
    title: "Travel Services",
    desc:
      "Book bus, flight, and hotel tickets for customers. Offer convenient travel solutions and earn margins on every booking.",
    path: "/irctc",
    img: "/travel services.png"
  },
  "Account Opening": {
    title: "Account Opening",
    desc:
      "Enable zero-balance bank account opening for customers with quick KYC and instant activation.",
    path: "/banking-services",
    img: "/Account Opening.png"
  },
  "Bill Payments": {
    title: "Bill Payments",
    desc:
      "Accept electricity, water, gas, mobile, and DTH bill payments. Increase footfall and earn commission on every bill paid.",
    path: "/payment-solutions",
    img: "/Bill Payments.png"
  },
  "Cash/Loan EMI": {
    title: "Cash / Loan EMI Collection",
    desc:
      "220+ billers are live in TharBnk. Customers can pay loan EMIs in cash. Retailers reuse this cash for AEPS & MATM transactions and earn from multiple sources.",
    path: "/emi-collection",
    img: "/CashLoan EMI.png"
  },
  "Gift Card": {
    title: "Digital Gift Cards",
    desc:
      "Sell digital gift cards for 100+ brands like Amazon, Google Play, Netflix, and more. Instant code generation and delivery for high customer satisfaction.",
    path: "/gift-card",
    img: "/Gift card.png"
  },
  "Solar Installation": {
    title: "Solar Installation",
    desc:
      "Partner with TharBnk to provide affordable solar energy solutions for homes and businesses. Reduce electricity bills and promote green energy.",
    path: "/solar",
    img: "/solar installation.png"
  },
  "Bike Insurance": {
    title: "Bike Insurance",
    desc:
      "Instant two-wheeler insurance for all types of bikes and scooters. Multiple insurer options with best-in-market premiums.",
    path: "/bike-insurance",
    img: "/Bike Insurance.png"
  },
  "Car Insurance": {
    title: "Car Insurance",
    desc:
      "Premium four-wheeler insurance with cashless garage networks and 24/7 roadside assistance across India.",
    path: "/car-insurance",
    img: "/Car Insurance.png"
  },
  "Health Insurance": {
    title: "Health Insurance",
    desc:
      "Complete medical security for families with coverage at 10,000+ top hospitals. Zero-paperwork digital issuance.",
    path: "/health-insurance",
    img: "/Health insurance.png"
  },
  "Hospicash": {
    title: "Hospicash Insurance",
    desc:
      "Daily hospital cash allowance to cover medical bills and recovery costs during hospitalization. Easy claims processing.",
    path: "/hospicash",
    img: "/Hospicash Insurance.png"
  },
  "Courier Point": {
    title: "Official Courier Point",
    desc:
      "Become the official courier point for your city with partners like Shadowfax, Delhivery, and Xpressbees. Book parcels and earn high commissions.",
    path: "/courier",
    img: "/courier service point.png"
  },
  "PAN Card Agent": {
    title: "Authorized PAN Card Agent",
    desc:
      "Onboard as a PAN card agent and provide new PAN applications, corrections, and instant e-PAN generation for your local customers with ease.",
    path: "/pan-card",
    img: "/pan card agent.png"
  },
};

const Home = () => {
  const [activeService, setActiveService] = useState("Mini ATM");

  return (
    <div className="w-full">
            {/* ===== TOP BANNER ===== */}
      <div className="bg-gradient-to-r from-blue-700 to-cyan-400 py-10 text-center text-white">
        <h1 className="text-3xl md:text-4xl font-semibold">
          Become a Free Retailer & Earn Up to ₹50,000 Per Month
        </h1>

        <div className="mt-6 flex justify-center gap-4">
          <Link to="/register">
            <button className="bg-blue-600 px-6 py-2 rounded-md font-medium hover:bg-blue-700">
              Calculate Income
            </button>
          </Link>
        </div>
      </div>
        <div className="max-w-7xl mx-auto px-6 py-14">
      <h2 className="text-3xl font-bold text-center mb-12">
        One Wallet – Multiple Services
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        {/* ===== LEFT MENU ===== */}
        <div className="md:col-span-3 bg-white rounded-xl shadow p-4">
          {services.map((item) => (
            <div
              key={item}
              onClick={() => setActiveService(item)}
              className={`flex justify-between items-center px-4 py-3 rounded-md cursor-pointer mb-1 transition
              ${
                activeService === item
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span>{item}</span>
              <span>›</span>
            </div>
          ))}
        </div>

        {/* ===== CENTER IMAGE ===== */}
        <div className="md:col-span-4 flex justify-center">
          <img
            src={serviceContent[activeService].img} // replace with your image
            alt={activeService}
            className="h-[420px] object-contain transition-all duration-300" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
        </div>

        {/* ===== RIGHT CONTENT ===== */}
        <div className="md:col-span-5">
          <h3 className="text-2xl font-semibold mb-4 text-blue-600">
            {serviceContent[activeService].title}
          </h3>

          <p className="text-gray-600 leading-relaxed mb-4">
            {serviceContent[activeService].desc}
          </p>

          <Link to={serviceContent[activeService].path} className="text-blue-600 font-medium hover:underline inline-block mt-2">
            Know More →
          </Link>
        </div>
      </div>
    </div>
    </div>
    
  );
};

export default Home;
