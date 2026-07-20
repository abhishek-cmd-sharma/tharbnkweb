import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const HeroBanner = () => {
  const slides = [
    {
        img: "/banner_banking.png",
        title: "Banking Hardware",
        subtitle: "MATM & Biometrics"
    },
    {
        img: "/banner_entertainment.png",
        title: "Home Entertainment",
        subtitle: "Airtel Digital TV"
    },
    {
        img: "/banner_store.png",
        title: "Store Automation",
        subtitle: "Thermal Printers"
    }
  ];

  return (
    <div className="w-full bg-slate-50 py-8">
      {/* CENTER CONTAINER */}
      <div className="max-w-7xl mx-auto px-4">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={true}
          loop={true}
          className="rounded-3xl overflow-hidden h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] shadow-2xl shadow-blue-100"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-full group">
                <img
                    src={slide.img}
                    alt={slide.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} 
                />
                {/* Overlay for better branding */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-transparent flex items-center px-12 md:px-24">
                    <div className="max-w-md">
                        <span className="inline-block px-3 py-1 bg-blue-600 text-white text-[10px] uppercase tracking-widest font-bold rounded-full mb-4">
                            Premium Products
                        </span>
                        <h2 className="text-white text-3xl md:text-5xl font-black mb-2 drop-shadow-lg">
                            {slide.title}
                        </h2>
                        <p className="text-blue-50 text-lg md:text-xl font-medium drop-shadow-md">
                            {slide.subtitle}
                        </p>
                    </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Custom Swiper Styles */}
      <style>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: #ffffff;
          background: rgba(37, 99, 235, 0.4);
          width: 50px;
          height: 50px;
          border-radius: 16px;
          backdrop-filter: blur(4px);
          transition: all 0.3s ease;
        }
        
        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background: rgba(37, 99, 235, 0.8);
          scale: 1.1;
        }

        .swiper-button-next::after,
        .swiper-button-prev::after {
          font-size: 20px;
          font-weight: bold;
        }

        .swiper-pagination-bullet {
          background: #2563eb;
          opacity: 0.3;
          height: 10px;
          width: 10px;
          transition: all 0.3s ease;
        }

        .swiper-pagination-bullet-active {
          opacity: 1;
          width: 30px;
          border-radius: 5px;
        }
      `}</style>
    </div>
  );
};

export default HeroBanner;
