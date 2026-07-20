import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import TharBnkLogo from "../img/thar-bnk-transparent.png";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Store,
  Network,
  Landmark,
  CreditCard,
  Send,
  Smartphone,
  Receipt,
  Tv,
  Wallet,
  Train,
  Bus,
  Truck,
  Shield,
  Bike,
  Car,
  HeartPulse,
  FileText,
  Sun,
  Moon,
  Gift,
  Menu,
  X,
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [partnerOpen, setPartnerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
    setPartnerOpen(false);
    setServicesOpen(false);
    if (document.activeElement) {
      document.activeElement.blur();
    }
  }, [location]);

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20 transition-all duration-300">

          {/* LOGO */}
          <Link to="/" className="flex items-center shrink-0 mr-4 md:mr-6">
            <img 
              src={TharBnkLogo} 
              alt="TharBnk" 
              className="h-[44px] md:h-[52px] xl:h-[56px] w-auto object-contain drop-shadow-sm transition-all duration-300" 
              onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} 
            />
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-8">

            <Link to="/about" className="nav-link">About Us</Link>
            <Link to="/onboarding" className="nav-link">Onboarding</Link>

            {/* PARTNER */}
            <div
              className="relative"
              onMouseEnter={() => setPartnerOpen(true)}
              onMouseLeave={() => setPartnerOpen(false)}
            >
              <button className="nav-link flex items-center gap-1 cursor-default ring-0 outline-none">
                Partner With Us <ChevronDown size={16} />
              </button>

              <div className={`absolute top-full left-0 pt-2 transition-all duration-200 ${partnerOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="w-72 bg-white rounded-xl shadow-xl p-3">
                  <NavLink to="/TharBnkRetailer">
                    <DropdownItem
                      icon={<Store />}
                      title="Retailer"
                      desc="Start your shop"
                    />
                  </NavLink>
                  <NavLink to="/TharBnk-distributor">
                    <DropdownItem
                      icon={<Network />}
                      title="Distributor"
                      desc="Manage network"
                    />
                  </NavLink>
                  <NavLink to="/Whitelabel">
                    <DropdownItem
                      icon={<Network />}
                      title="Whitelabel"
                      desc="Your own brand"
                    />
                  </NavLink>
                  <NavLink to="/Apipage">
                    <DropdownItem
                      icon={<Network />}
                      title="API Partner"
                      desc="Easy integration"
                    />
                  </NavLink>
                </div>
              </div>
            </div>

            {/* SERVICES */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="nav-link flex items-center gap-1 cursor-default ring-0 outline-none">
                Services <ChevronDown size={16} />
              </button>

              <div className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 transition-all duration-200 ${servicesOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="w-[1100px] bg-white rounded-3xl shadow-2xl p-8">
                  <div className="grid grid-cols-5 gap-8">

                    {/* BANKING */}
                    <MegaColumn title="BANKING" items={[
                      { icon: <Landmark />, text: "AEPS", path: "/aeps" },
                      { icon: <CreditCard />, text: "Micro ATM", path: "/micro-atm" },
                      { icon: <Send />, text: "Money Transfer", path: "/money-transfer" },
                      { icon: <Wallet />, text: "Banking Services", path: "/banking-services" },
                      { icon: <Wallet />, text: "Payment Solutions", path: "/payment-solutions" },
                    ]} />

                    {/* RECHARGE & BILL */}
                    <MegaColumn title="RECHARGE & BILL" items={[
                      { icon: <Smartphone />, text: "Mobile Recharge", path: "/mobile-recharge" },
                      { icon: <Receipt />, text: "Utility Bill Payment", path: "/bill-payment" },
                      { icon: <Tv />, text: "DTH Recharge", path: "/dth" },
                      { icon: <Wallet />, text: "Cash & EMI Collection", path: "/emi-collection" },
                    ]} />

                    {/* TRAVELLING */}
                    <MegaColumn title="TRAVELLING" items={[
                      { icon: <Train />, text: "IRCTC Booking", path: "/irctc" },
                      { icon: <Bus />, text: "Bus Ticket Agent", path: "/bus-ticket" },
                      { icon: <Truck />, text: "Courier Service Point", path: "/courier" },
                    ]} />

                    {/* INSURANCE */}
                    <MegaColumn title="INSURANCE" items={[
                      { icon: <HeartPulse />, text: "Health Insurance", path: "/health-insurance" },
                      { icon: <Shield />, text: "Hospicash Insurance", path: "/hospicash" },
                      { icon: <Bike />, text: "Bike Insurance", path: "/bike-insurance" },
                      { icon: <Car />, text: "Car Insurance", path: "/car-insurance" },
                    ]} />

                    {/* GOV & OTHERS */}
                    <MegaColumn title="GOV & OTHERS" items={[
                      { icon: <FileText />, text: "PAN Card Agent", path: "/pan-card" },
                      { icon: <Gift />, text: "Gift Card", path: "/gift-card" },
                      { icon: <Sun />, text: "Solar Installation", path: "/solar" },
                    ]} />

                  </div>
                </div>
              </div>
            </div>

            <Link to="/product" className="nav-link">Product</Link>
            <Link to="/blog" className="nav-link">Blog</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div>

          {/* ACTION */}
          <div className="hidden lg:flex gap-3 items-center">
            {/* THEME TOGGLE */}
            <button 
              onClick={toggleTheme}
              className="p-2 border border-slate-200 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200 theme-toggle-btn"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {!user ? (
              <>
                <Link
                  to="/login"
                  className="px-6 py-2 rounded-xl text-blue-600 font-bold hover:bg-blue-50 transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/login"
                  className="px-6 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors duration-200"
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">{user.firstName || "User"}</p>
                  <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Active Partner</p>
                </div>
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer"
                >
                  <Store size={20} />
                </button>
                <button 
                  onClick={logout}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            )}
          </div>

          {/* MOBILE */}
          <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
            className="lg:hidden bg-white border-t">
            <div className="p-6 space-y-4 flex flex-col h-[60vh] overflow-y-auto">
              <Link to="/about" className="block py-3 border-b border-gray-50 text-slate-700 font-medium">About Us</Link>
              <Link to="/onboarding" className="block py-3 border-b border-gray-50 text-slate-700 font-medium">Onboarding</Link>
              <Link to="/product" className="block py-3 border-b border-gray-50 text-slate-700 font-medium">Product</Link>
              <Link to="/blog" className="block py-3 border-b border-gray-50 text-slate-700 font-medium">Blog</Link>
              <Link to="/contact" className="block py-3 border-b border-gray-50 text-slate-700 font-medium">Contact</Link>
              
              <div className="pt-4 pb-2">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Partner Opportunities</p>
                 <div className="grid grid-cols-2 gap-3">
                    <Link to="/TharBnkRetailer" className="p-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-600 text-center">Retailer</Link>
                    <Link to="/TharBnk-distributor" className="p-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-600 text-center">Distributor</Link>
                    <Link to="/Whitelabel" className="p-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-600 text-center">Whitelabel</Link>
                    <Link to="/Apipage" className="p-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-600 text-center">API Partner</Link>
                 </div>
              </div>

              <div className="flex flex-col gap-4 mt-6">
                {!user ? (
                  <>
                    <Link to="/login" className="px-6 py-4 rounded-2xl text-blue-600 font-bold border-2 border-blue-50 text-center bg-blue-50/30">Login</Link>
                    <Link to="/login" className="px-6 py-4 rounded-2xl bg-blue-600 text-white font-bold text-center shadow-lg shadow-blue-200">Get Started Free</Link>
                  </>
                ) : (
                  <>
                    <button onClick={() => navigate('/dashboard')} className="px-6 py-4 rounded-2xl bg-blue-600 text-white font-bold text-center">Go to Dashboard</button>
                    <button onClick={logout} className="px-6 py-4 rounded-2xl text-red-600 font-bold border-2 border-red-50 text-center">Logout</button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

/* COMPONENTS */
const DropdownItem = ({ icon, title, desc }) => (
  <div className="flex gap-3 p-3 rounded-lg hover:bg-blue-50 cursor-pointer">
    <div className="text-blue-600">{icon}</div>
    <div>
      <div className="font-bold">{title}</div>
      <div className="text-xs text-gray-500">{desc}</div>
    </div>
  </div>
);

const MegaColumn = ({ title, items }) => (
  <div>
    <h4 className="text-blue-600 font-bold mb-4 text-sm">{title}</h4>
    {items.map((item, i) => (
      <MegaItem key={i} {...item} />
    ))}
  </div>
);

const MegaItem = ({ icon, text, path }) => (
  <Link to={path} className="flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-gray-50">
    <span className="text-blue-600">{icon}</span>
    <span className="text-sm font-medium">{text}</span>
  </Link>
);

export default Navbar;