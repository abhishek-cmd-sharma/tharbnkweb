import { Link } from "react-router-dom";
import React from "react";
import { ShoppingCart, ArrowRight, Zap, ShieldCheck, Star, ChevronRight, Package } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const sliderData = [
  {
    title: "Official Banking Hardware",
    highlight: "MATM Pro",
    desc: "Experience zero-lag transactions with our certified Micro ATM solutions. Best-in-class security for every cash-out.",
    img: "/matm_pro.png",
    accent: "blue"
  },
  {
    title: "High Performance",
    highlight: "Thermal Printers",
    desc: "Speed up your business with wireless Bluetooth printers. Reliable receipt generation for every digital payment.",
    img: "/thermal_printer.png",
    accent: "emerald"
  },
  {
    title: "Digital Box",
    highlight: "Entertainment",
    desc: "Onboard your customers for premium TV experiences. Official Airtel Set Top Box with exclusive distributor margins.",
    img: "/airtel_box.png",
    accent: "indigo"
  }
];

const products = [
  {
    name: "MATM Machine Pro",
    price: "₹1,499.00",
    oldPrice: "₹2,999.00",
    img: "/matm_pro.png",
    tag: "Best Seller",
    desc: "Premium handheld ATM for high-speed cash withdrawals."
  },
  {
    name: "Mini ATM Lite Machine",
    price: "₹1,499.00",
    oldPrice: "₹2,999.00",
    img: "/mini_atm_lite.png",
    tag: "Essential",
    desc: "Compact and reliable biometric ATM solution."
  },
  {
    name: "Bluetooth Thermal Printer",
    price: "₹2,499.00",
    oldPrice: "₹3,999.00",
    img: "/thermal_printer.png",
    tag: "High Speed",
    desc: "Wireless receipts for all your digital transactions."
  },
  {
    name: "Biometric Printer 2-in-1",
    price: "₹4,299.00",
    oldPrice: "₹7,999.00",
    img: "/biometric_printer.png",
    tag: "Advanced",
    desc: "Integrated biometric scanner with thermal printing."
  },
  {
    name: "Airtel Bachat Box",
    price: "₹1,799.00",
    oldPrice: "₹2,999.00",
    img: "/airtel_box.png",
    tag: "Entertainment",
    desc: "Official Airtel Set Top Box with premium channels."
  },
  {
    name: "Digital TV Connection",
    price: "₹1,949.00",
    oldPrice: "₹3,999.00",
    img: "/airtel_box.png",
    tag: "Value Pack",
    desc: "6 Month free plan with new official connection."
  },
];

const Products = () => {
  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* HERO SLIDER SECTION */}
      <section className="bg-white border-b border-slate-100">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 5000 }}
          pagination={{ clickable: true }}
          navigation
          loop={true}
          className="h-[600px]"
        >
          {sliderData.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <div className="max-w-7xl mx-auto px-6 h-full grid lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-blue-600 uppercase bg-blue-50 border border-blue-100 rounded-full">
                    <Package size={14} /> Official {slide.highlight}
                  </div>
                  <h1 className="text-4xl md:text-7xl font-black leading-tight text-slate-900 mb-8">
                    {slide.title} <br/> <span className="text-blue-600">{slide.highlight}</span>
                  </h1>
                  <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
                    {slide.desc}
                  </p>
                  <div className="flex flex-wrap gap-5">
                    <a href="#store-grid" className="bg-slate-900 hover:bg-black text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl flex items-center gap-2">
                       Explore Store <ArrowRight size={20} />
                    </a>
                  </div>
                </div>
                <div className="order-1 lg:order-2 relative flex justify-center h-full items-center">
                   <div className="absolute inset-0 bg-blue-50/50 rounded-full blur-[100px] scale-75 opacity-50"></div>
                   <img 
                     src={slide.img} 
                     alt={slide.highlight} 
                     className="relative z-10 w-full max-w-[450px] object-contain drop-shadow-3xl transform hover:scale-105 transition-transform duration-700"
                   />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* PRODUCT GRID SECTION */}
      <section id="store-grid" className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Equip Your <span className="text-blue-600">Digital Store</span></h2>
              <p className="text-lg text-slate-500 leading-relaxed italic">
                 "Professional grade hardware for professional grade businesses."
              </p>
            </div>
            <div className="flex gap-4">
               <div className="bg-white px-6 py-3 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3">
                  <ShieldCheck className="text-green-500" size={20} />
                  <span className="text-sm font-bold">1 Year Warranty</span>
               </div>
               <div className="bg-white px-6 py-3 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3">
                  <Zap className="text-orange-500" size={20} />
                  <span className="text-sm font-bold">Fast Delivery</span>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((item, index) => (
              <div key={index} className="group bg-white rounded-[2rem] border border-slate-100 hover:border-blue-200 p-8 transition-all duration-300 shadow-sm hover:shadow-2xl relative overflow-hidden flex flex-col">
                {/* Product Tag */}
                <div className="absolute top-6 right-6">
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-blue-100">
                    {item.tag}
                  </span>
                </div>

                {/* IMAGE AREA */}
                <div className="relative mb-8 pt-4">
                  <div className="absolute inset-0 bg-blue-50/50 rounded-2xl group-hover:scale-105 transition-transform duration-500"></div>
                  <img
                    src={item.img}
                    alt={item.name}
                    className="relative z-10 h-48 w-full object-contain transform group-hover:-translate-y-2 transition-transform duration-500"
                    onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }}
                  />
                </div>

                {/* CONTENT AREA */}
                <div className="flex-grow flex flex-col">
                  <div className="flex items-center gap-1 mb-3 text-orange-400">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <span className="text-[10px] font-bold text-slate-400 ml-1">4.9/5</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Retail Price</p>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-slate-900">{item.price}</span>
                        <span className="text-xs text-slate-400 line-through font-bold">{item.oldPrice}</span>
                      </div>
                    </div>
                    <Link to="/contact">
                      <button className="bg-slate-900 hover:bg-black text-white p-3 rounded-xl transition-all shadow-lg group-hover:scale-110">
                        <ShoppingCart size={20} />
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BULK INQUIRY CTA */}
      <section className="bg-slate-50 pb-24 px-6">
         <div className="max-w-5xl mx-auto bg-blue-600 rounded-[2.5rem] p-10 md:p-16 text-white text-center relative overflow-hidden shadow-2xl shadow-blue-200">
            <div className="relative z-10">
               <h2 className="text-3xl md:text-5xl font-black mb-6">Become a Hardware <span className="opacity-80">Bulk Distributor</span></h2>
               <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Scaling across regions? Get exclusive distributor pricing for bulk hardware orders.</p>
               <Link to="/contact">
                  <button className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all flex items-center gap-2 mx-auto">
                    Inquire Bulk Order <ChevronRight size={20} />
                  </button>
               </Link>
            </div>
            <div className="absolute top-0 right-0 -mr-24 -mt-24 w-80 h-80 bg-white/10 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 bg-blue-900/20 rounded-full blur-[80px]"></div>
         </div>
      </section>
    </div>
  );
};

export default Products;
