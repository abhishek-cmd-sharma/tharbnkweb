import { Link } from "react-router-dom";
import React, { useState } from 'react';
import { Search, ChevronRight, User, Calendar, ArrowRight } from 'lucide-react';

const blogData = [
  {
    id: 1,
    title: "Top 10 AEPS Service Provider Company List in India 2026",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop",
    category: "Banking",
    date: "Oct 24, 2026",
    author: "Fintech Expert",
    desc: "Discover the leading AEPS providers transforming rural banking in India with cutting-edge biometric security."
  },
  {
    id: 2,
    title: "Best Mobile Recharge Commission App in India 2026",
    image: "https://images.unsplash.com/photo-1512428559083-a401a3ddbd1f?q=80&w=1000&auto=format&fit=crop",
    category: "Recharge",
    date: "Oct 22, 2026",
    author: "Telecom Guide",
    desc: "Maximize your retail margins with the highest commission structures for pre-paid and post-paid recharges."
  },
  {
    id: 3,
    title: "SBI Balance Check Number - Official Banking Guide",
    image: "https://images.unsplash.com/photo-1621641032193-23b5700d24bc?q=80&w=2000&auto=format&fit=crop",
    category: "Banking",
    date: "Oct 20, 2026",
    author: "Banking Tips",
    desc: "A comprehensive guide on instant balance verification for SBI account holders through secure official channels."
  },
  {
    id: 4,
    title: "How to Apply for Pan Card - Step-by-Step Guide",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1000&auto=format&fit=crop",
    category: "Legal",
    date: "Oct 18, 2026",
    author: "Legal Desktop",
    desc: "Everything you need to know about applying for or correcting your PAN card through the official NSDL portal."
  },
  {
    id: 5,
    title: "Start Your IRCTC Agent Business with TharBnk",
    image: "https://images.unsplash.com/photo-1474487588130-8069a962d1f3?q=80&w=1000&auto=format&fit=crop",
    category: "Travel",
    date: "Oct 15, 2026",
    author: "Travel Guru",
    desc: "Learn how to legally book train tickets and earn commissions as an authorized IRCTC agent."
  },
  {
    id: 6,
    title: "The Impact of Digital Wallets on Rural Economy",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
    category: "Economy",
    date: "Oct 12, 2026",
    author: "Market Analyst",
    desc: "Analyzing how mobile-first banking solutions are driving financial inclusion in Tier 3 and Tier 4 cities."
  },
];

const BlogCard = ({ title, image, category, date, author, desc }) => (
  <div className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full relative">
    <div className="relative h-64 overflow-hidden">
      <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors z-10"></div>
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} 
      />
      <span className="absolute top-6 left-6 z-20 bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest border border-white/50">
        {category}
      </span>
    </div>
    
    <div className="p-8 flex flex-col flex-grow relative z-20 bg-white">
      <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 mb-4 uppercase tracking-widest">
        <span className="flex items-center gap-1"><Calendar size={12} /> {date}</span>
        <span className="flex items-center gap-1"><User size={12} /> {author}</span>
      </div>
      <h3 className="text-xl font-bold text-slate-900 leading-tight group-hover:text-blue-600 transition-colors mb-4 line-clamp-2">
        {title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3 italic">
        "{desc}"
      </p>
      
      <div className="mt-auto pt-6 border-t border-slate-50">
        <Link to="/TharBnkOpportunities" className="flex items-center gap-2 text-sm font-black text-slate-900 group-hover:text-blue-600 transition-all uppercase tracking-widest">
          Read Article <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
        </Link>
      </div>
    </div>
  </div>
);

const BlogPage = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* HEADER SECTION - PREMIUM EDITORIAL */}
      <header className="bg-white border-b border-slate-100 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
              Insight <span className="text-blue-600">Hub</span>
            </h1>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Official TharBnk Publications</p>
          </div>
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Search guides & news..." 
              className="w-full pl-12 pr-6 py-4 bg-slate-100/50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600 transition-all outline-none font-medium"
            />
            <Search className="absolute left-4 top-4 text-slate-400" size={20} />
          </div>
        </div>
      </header>

      {/* FEATURED BLOG BANNER */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
         <div className="bg-slate-900 rounded-[3rem] p-10 md:p-20 text-white relative overflow-hidden shadow-3xl flex flex-col md:flex-row gap-12 items-center">
            <div className="relative z-10 flex-1">
               <span className="bg-blue-600 text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest mb-8 inline-block">Featured Insight</span>
               <h2 className="text-4xl md:text-6xl font-black leading-tight mb-8 tracking-tight">The Future of <br/> Fintech in <span className="text-blue-500">Rural India</span></h2>
               <p className="text-slate-400 text-lg mb-10 max-w-xl italic">"Empowering 1.5 million retailers through localized digital banking innovation."</p>
               <Link to="/register">
                 <button className="bg-white text-slate-900 px-10 py-4 rounded-xl font-bold transition-all hover:bg-blue-600 hover:text-white flex items-center gap-2">
                   Learn More <ChevronRight size={20} />
                 </button>
               </Link>
            </div>
            <div className="relative z-10 w-full md:w-1/3">
               <div className="absolute -inset-10 bg-blue-600/20 blur-[100px] rounded-full"></div>
               <img src="/official_hero.png" alt="Fintech Future" className="relative z-10 w-full animate-float" />
            </div>
         </div>
      </section>

      {/* MAIN CONTENT GRID */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {blogData.map((blog) => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>

        {/* PREMIUM PAGINATION */}
        <div className="mt-24 flex justify-center items-center gap-4">
          <button className="px-8 py-4 bg-white border border-slate-100 rounded-2xl font-black text-sm uppercase tracking-widest shadow-sm hover:shadow-xl transition-all">Prev</button>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-sm transition-all ${
                  currentPage === page 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-200' 
                  : 'bg-white text-slate-400 border border-slate-100 hover:bg-blue-50'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          <button className="px-8 py-4 bg-slate-900 text-white border border-slate-900 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-black transition-all">Next</button>
        </div>
      </main>
    </div>
  );
};

export default BlogPage;