import React from "react";
import mobile from "../img/mobile.png";
import {
  FaUsers,
  FaWallet,
  FaRupeeSign,
  FaShieldAlt,
} from "react-icons/fa";
import { MdWorkspacePremium } from "react-icons/md";

const WhyTharbank = () => {
  return (
    <section className="bg-[#f8f9fb] py-20">
      <div className="space-y-16 pl-6 lg:pl-10">

        {/* ===== HEADING ===== */}
        <h2 className="text-[38px] font-bold text-center text-black mb-3">
          Why Tharbank?
        </h2>
        <p className="text-center text-gray-600 max-w-4xl mx-auto mb-20 text-[15px]">
          Tharbank offers many advantages which makes it one of the best option for
          anyone who is looking to start a business
        </p>

        {/* ===== MAIN GRID ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">

          {/* ===== LEFT FEATURES ===== */}
          <div className="space-y-16">

            {/* 14 Years */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 rounded-full border-2 border-blue-600 flex items-center justify-center text-blue-600 font-bold text-lg">
                14
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  14 Years Old
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                  Trusted by businesses for over 14 years, offering reliable
                  services and proven industry experience.
                </p>
              </div>
            </div>

            {/* Users */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl">
                <FaUsers />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  5 lacs+ Users
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                  Join a community of over 5 lakh satisfied users who trust
                  Tharbank for their AEPS and other transactions.
                </p>
              </div>
            </div>

            {/* Secure */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 rounded-full border-2 border-blue-600 flex items-center justify-center text-blue-600 text-xl">
                <FaShieldAlt />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  100% Secure
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                  Enjoy complete peace of mind with our 100% secure platform for
                  safe transactions and data protection.
                </p>
              </div>
            </div>
          </div>

          {/* ===== MOBILE IMAGE ===== */}
          <div className="flex justify-center">
            <img
              src={mobile}
              alt="Tharbank App"
              className="h-[560px] object-contain"
            />
          </div>

          {/* ===== RIGHT FEATURES ===== */}
          <div className="space-y-16">

            {/* No Joining Fee */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl">
                <FaRupeeSign />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  0 Joining Fee
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                  Start using Tharbank with no joining fee, making it accessible
                  for everyone to grow their business.
                </p>
              </div>
            </div>

            {/* Commission */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl">
                <MdWorkspacePremium />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  Highest Commission
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                  Earn the highest commissions in the industry, helping you
                  maximise your profits effortlessly.
                </p>
              </div>
            </div>

            {/* Wallet */}
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl">
                <FaWallet />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">
                  Single Wallet
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
                  Manage 30+ services with a single wallet. There is no need to
                  maintain funds in different wallets.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyTharbank;
