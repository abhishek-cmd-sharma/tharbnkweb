import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
// partner logos
import a from "../img/download.png";
import b from "../img/download.jpg";
import c from "../img/download (1).jpg";
import d from "../img/download (1).png";
import e from "../img/download (2).jpg";
import f from "../img/download (2).png";
import g from "../img/download (3).png";
import h from "../img/download (3).jpg";


const partners = [a,b,c,d,e,f,g,h];

const PartnersAndDownload = () => {
  return (
    <section className="w-full bg-white">

      {/* ================= PARTNERS ================= */}
      <div className="pt-20 pb-14 text-center">
        <h2 className="text-[32px] font-semibold mb-12">
          Our Partners
        </h2>

        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={5}
            spaceBetween={60}
            loop
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            speed={900}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              320: { slidesPerView: 2 },
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 5 },
            }}
            className="pb-12"
          >
            {partners.map((logo, index) => (
              <SwiperSlide key={index}>
                <div className="flex justify-center items-center h-20">
                  <img
                    src={logo}
                    alt="partner"
                    className="h-10 transition duration-300 hover:scale-110" onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      
    </section>
  );
};

export default PartnersAndDownload;
