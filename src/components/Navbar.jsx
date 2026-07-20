import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LogOut, User, Home, FileText, Gift, ShoppingBag, Settings, Sun, Moon } from 'lucide-react';
import apiService from '../services/apiService';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [walletBalance, setWalletBalance] = useState(user?.walletBalance || 0);

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const token = localStorage.getItem('TharBnk_token') || localStorage.getItem('token');
        if (!token) return;
        const walletData = await apiService.get('/api/wallet/balance');
        if (walletData.success || walletData.balance !== undefined) {
          const bal = walletData?.Data?.balance || walletData?.data?.balance || walletData?.balance || 0;
          setWalletBalance(Number(bal));
        }
      } catch (err) {
        console.error("Failed to fetch balance in Navbar", err);
      }
    };
    fetchBalance();

    const handleBalanceUpdate = (e) => {
      if (e.detail !== undefined) {
        setWalletBalance(e.detail);
      }
    };

    window.addEventListener('balance_update', handleBalanceUpdate);

    return () => {
      window.removeEventListener('balance_update', handleBalanceUpdate);
    };
  }, [location.pathname]); // Refetch on navigation

  const navLinks = [
    { label: 'Home', path: '/dashboard' },
    { label: 'Wallet', path: '/wallet' },
    { label: 'Reports', path: '/reports' },
    { label: 'eStore', path: '/store' },
    { label: 'Settings', path: '/profile' },
  ];

  return (
    <>
      <nav className="bg-blue-700 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

          {/* Logo & Brand */}
          <div className="flex items-center gap-8">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => navigate('/dashboard')}
            >
              <img
                src="/logo.png"
                alt="TharBnk Logo"
                className="h-8 w-auto object-contain bg-white rounded p-1"
                onError={(e) => { e.target.style.display = 'none' }}
              />
              <h1 className="text-2xl font-bold tracking-tight">TharBnk</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === link.path
                    ? 'bg-blue-800 text-white'
                    : 'text-blue-100 hover:bg-blue-600'
                    }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Side: User Profile & Logout */}
          <div className="flex items-center gap-4">
            <div className="hidden md:block text-right">
              <p className="text-sm font-semibold">{user?.firstName || user?.name || user?.fullName || user?.username || "User"}</p>
              <p className="text-xs text-blue-200">Bal: ₹{walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>

            {/* THEME TOGGLE */}
            <button 
              onClick={toggleTheme}
              className="p-2 hover:bg-blue-600 rounded-full transition text-blue-100 hover:text-white"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* CLICKABLE AVATAR */}
            <div
              onClick={() => navigate('/profile')}
              className="h-9 w-9 bg-blue-500 rounded-full flex items-center justify-center border-2 border-blue-400 cursor-pointer hover:bg-blue-600 transition overflow-hidden"
              title="Manage Profile"
            >
              {user?.avatar ? (
                <img src={user.avatar} alt="Avatar" className="h-full w-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
              ) : (
                <User size={20} />
              )}
            </div>

            <button
              onClick={logout}
              className="p-2 hover:bg-blue-600 rounded-full transition text-blue-100 hover:text-white"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 md:hidden flex justify-around items-center h-16 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        {[
          { label: 'Home', path: '/dashboard', icon: <Home size={20} /> },
          { label: 'Reports', path: '/reports', icon: <FileText size={20} /> },
          { label: 'Play & Win', path: '/reward-league', icon: <Gift size={20} /> },
          { label: 'e-Store', path: '/store', icon: <ShoppingBag size={20} /> },
          { label: 'Settings', path: '/profile', icon: <Settings size={20} /> },
        ].map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-all ${
                isActive ? 'text-blue-700 font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className={`${isActive ? 'text-blue-700' : 'text-slate-400'}`}>
                {tab.icon}
              </div>
              <span className="text-[10px] mt-1 tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};

export default Navbar;