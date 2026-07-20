import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import googlePlay from "../img/googlePlay.png";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slideData = [
  {
    id: 0,
    type: "national",
    title: "Atmanirbhar Bharat ki Pehchan,",
    highlight: "Har Dukaan Digital Pradhan",
    description:
      "A national movement to uplift Bharat by giving every household easy access to DBT funds, digital payments and essential banking services at a store nearby. Earn ₹2,00,000+ per year.",
    image: "/atmanirbhar_graphic.png",
    bgColor: "bg-white",
  },
  {
    id: 1,
    type: "bank",
    title: "Become A Digital Banker",
    highlight: "Offer 25+ Services",
    description:
      "Convert your shop into a mini bank and offer 25+ banking and utility services. Join TharBnk and increase your monthly income.",
    image: "/Digital banking services in motion.png",
    bgColor: "bg-white",
  },
  {
    id: 2,
    type: "insurance",
    title: "Multiple Insurance Products",
    highlight: "One Platform",
    description:
      "Offer your customers 2-wheeler or 4-wheeler insurance. Earn maximum commission on hospicash or health insurance.",
    image: "/Insurance solutions on a single platform.png",
    bgColor: "bg-white",
  },
  {
    id: 3,
    type: "travel",
    title: "Start Your Own Travel",
    highlight: "Company",
    description:
      "Offer multiple travel services such as bus or flight bookings. Become an IRCTC Agent with TharBnk and earn on train tickets.",
    image: "/start your own travel company.png",
    bgColor: "bg-white",
  },
];

const HeroSlider = () => {
  return (
    <div className="relative w-full overflow-hidden">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop
        className="h-[600px] md:h-[650px]"
      >
        {slideData.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className={`relative flex items-center h-full px-6 md:px-24 overflow-hidden ${slide.bgColor}`}
            >
              {/* ================= LEFT CONTENT ================= */}
              <div className="w-full md:w-1/2 z-10">
                <h1 className="text-4xl md:text-[60px] font-bold text-[#1e3a8a] leading-tight">
                  {slide.title}
                  <br />
                  <span className="text-[#2563eb]">
                    {slide.highlight}
                  </span>
                </h1>

                <p className="mt-6 text-base md:text-lg text-gray-700 max-w-xl leading-relaxed">
                  {slide.description}
                </p>

                <div className="flex items-center gap-4 mt-8">
                  <img
                    src={googlePlay}
                    alt="Google Play"
                    className="h-12 cursor-pointer" onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />

                  <Link to="/register">
                    <button className="bg-[#2563eb] text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md">
                      Join Now
                    </button>
                  </Link>
                </div>
              </div>

              {/* ================= RIGHT SECTION ================= */}
              <div className="hidden md:flex w-1/2 relative items-center justify-center">
                {/* Background Curve */}
                {/* Background Curve Removed */}

                {/* Person/Graphic Image */}
                <img
                  src={slide.image}
                  alt="Hero"
                  className="relative z-10 h-[520px] object-contain transition-transform duration-500 hover:scale-[1.02] mix-blend-multiply"
                  onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }}
                />

                {/* Background Glow Removed */}

                {/* ========== FLOATING CARDS (SLIDE 1) ========== */}
                {slide.type === "bank" && (
                  <>
                    {/* Rating */}
                    <div className="absolute top-20 left-16 bg-white px-4 py-3 rounded-xl shadow-lg z-20">
                      <p className="text-sm font-semibold">4.8%</p>
                      <p className="text-xs text-gray-500">Overall Rating</p>
                    </div>

                    {/* Monthly Income */}
                    <div className="absolute top-16 right-10 bg-white px-5 py-4 rounded-xl shadow-lg z-20">
                      <p className="text-sm font-semibold">Monthly Income</p>
                      <p className="text-xl font-bold text-[#2563eb]">
                        ₹50,000+
                      </p>
                    </div>

                    {/* Retailers */}
                    <div className="absolute bottom-32 right-8 bg-white px-5 py-4 rounded-xl shadow-lg z-20">
                      <p className="text-sm font-semibold">
                        No. of Retailers
                      </p>
                      <p className="text-xl font-bold text-[#2563eb]">
                        5,00,000+
                      </p>
                    </div>

                    {/* Satisfaction */}
                    <div className="absolute bottom-10 left-16 bg-white px-5 py-4 rounded-xl shadow-lg z-20">
                      <p className="text-sm font-semibold">
                        Client Satisfaction
                      </p>
                      <p className="text-xl font-bold text-green-600">
                        94.5%
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ================= SWIPER CUSTOM STYLE ================= */}
      <style>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: #60a5fa !important;
          opacity: 0.7;
        }

        .swiper-button-next:after,
        .swiper-button-prev:after {
          font-size: 52px !important;
          font-weight: 200;
        }

        .swiper-pagination-bullet-active {
          background: #2563eb !important;
        }
      `}</style>
    </div>
  );
};

export default HeroSlider;
