import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ServiceSection from '../components/ServiceSection'; // IMPORT NEW COMPONENT
import MarqueeText from '../components/MarqueeText';
import apiService from '../services/apiService';

import { useAuth } from '../context/AuthContext';
import { useKYC } from '../context/KYCContext';
import {
  Search, Wallet, TrendingUp, Clock,
  Bell, CheckCircle, Loader2,
  Smartphone, AlertCircle, Gift
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { kycStatus } = useKYC();
  const navigate = useNavigate();

  const isKycSubmitted = user?.kycStatus === 'submitted' || user?.kycStatus === 'under_review' || kycStatus?.overall?.status === 'submitted' || kycStatus?.overall?.status === 'under_review';
  const isKycVerified = user?.kycStatus === 'verified' || kycStatus?.overall?.status === 'verified';

  const [groupedServices, setGroupedServices] = useState({});
  const [loadingServices, setLoadingServices] = useState(true);
  const [pinnedCategory, setPinnedCategory] = useState(null);

  const [walletBalance, setWalletBalance] = useState(0);
  const [cashbackBalance, setCashbackBalance] = useState(0);
  const [earnings, setEarnings] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [recentTxns, setRecentTxns] = useState([]);

  const [scrollingNews, setScrollingNews] = useState("");
  const [notifications, setNotifications] = useState([]);

  // --- GET LIVE STATS FROM API ---
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        // Fetch Wallet Balance
        const walletData = await apiService.get('/api/wallet/balance');
        if (walletData.success || walletData.balance !== undefined) {
          const bal = walletData?.Data?.balance || walletData?.data?.balance || walletData?.balance || 0;
          const cbBal = walletData?.Data?.cashbackBalance || walletData?.data?.cashbackBalance || walletData?.cashbackBalance || 0;
          setWalletBalance(Number(bal));
          setCashbackBalance(Number(cbBal));
          // Emit event to sync with Navbar
          window.dispatchEvent(new CustomEvent('balance_update', { detail: Number(bal) }));
        }

        // Fetch Commission/Earnings
        const commData = await apiService.get('/api/user/commission-stats');
        if (commData.success && commData.data) {
          setEarnings(commData.data.totalCommissionEarned || 0);
        }

        // Fetch Recent Transactions
        const txnsData = await apiService.get('/api/wallet/transactions?limit=5');
        if (txnsData.success && txnsData.data && txnsData.data.transactions) {
          setRecentTxns(txnsData.data.transactions);
          const pending = txnsData.data.transactions.filter(t => t.status === 'pending').length;
          setPendingCount(pending);
        }

        // Fetch Notifications
        const notifData = await apiService.get('/api/user/notifications');
        if (notifData.success && notifData.data) {
          setNotifications(notifData.data);
        }
      } catch (err) {
        console.error("Failed to fetch live stats", err);
      }

      try {
        const token = localStorage.getItem('token');
        if (token) {
          const cbData = await apiService.get('/api/retailer/cashbook/status');
          if (cbData.success && cbData.data && cbData.data.isBlocked) {
            if (cbData.data.yesterdayStatus === 'submitted') {
              import('react-hot-toast').then(({ default: toast }) => {
                toast.info("Your register is pending admin approval. Please wait.", { duration: 5000, id: 'cashbook_pending_dash' });
              });
            } else {
              import('react-hot-toast').then(({ default: toast }) => {
                toast.error(`Your cashbook for ${cbData.data.oldestUnapprovedDate || 'previous day'} is ${cbData.data.yesterdayStatus}. Please upload again.`, { duration: 8000, id: 'cashbook_upload_dash' });
              });
              setTimeout(() => {
                window.location.href = `/merchant/cashbook${cbData.data.oldestUnapprovedDate ? '?date=' + cbData.data.oldestUnapprovedDate : ''}`;
              }, 2000);
            }
          }
        }
      } catch (err) {
        console.error("Failed to fetch cashbook status", err);
      }
    };
    fetchStats();
  }, []);

  // --- NOTIFICATION HANDLERS ---
  const handleMarkAllAsRead = async () => {
    try {
      const data = await apiService.put('/api/user/notifications/read');
      if (data.success) {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
      }
    } catch (err) {
      console.error("Failed to mark notifications as read", err);
    }
  };

  const handleClearAllNotifications = async () => {
    try {
      const data = await apiService.delete('/api/user/notifications/delete');
      if (data.success) {
        setNotifications([]);
      }
    } catch (err) {
      console.error("Failed to clear notifications", err);
    }
  };

  const formatTimeAgo = (dateString) => {
    if (!dateString) return '';
    const diff = new Date() - new Date(dateString);
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ago`;
    return `${Math.floor(hours / 24)} days ago`;
  };

  // --- GET SERVICES FROM API ---
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const result = await apiService.get('/api/admin/service/public');

        if (result.success) {
          const apiData = result.data;

          let flatServices = [];
          if (Array.isArray(apiData)) {
            flatServices = apiData;
          } else if (apiData && typeof apiData === 'object') {
            Object.values(apiData).forEach(arr => {
              if (Array.isArray(arr)) flatServices.push(...arr);
            });
          }

          if (flatServices.length > 0) {
            const mobileGrouping = {
              'Banking': [],
              'Bill Payments': [],
              'B2C Services': [],
              'Merchant Services': [],
              'Travel & Booking': [],
              'Insurance': []
            };

            const findAndPush = (service) => {
              const cat = (service.category || '').toLowerCase();
              if (cat.includes('banking')) mobileGrouping['Banking'].push(service);
              else if (cat.includes('utility')) mobileGrouping['Bill Payments'].push(service);
              else if (cat.includes('b2c')) mobileGrouping['B2C Services'].push(service);
              else if (cat.includes('merchant')) mobileGrouping['Merchant Services'].push(service);
              else if (cat.includes('travel')) mobileGrouping['Travel & Booking'].push(service);
              else if (cat.includes('insurance')) mobileGrouping['Insurance'].push(service);
              else mobileGrouping['Bill Payments'].push(service); // fallback
            };

            flatServices.forEach(service => {
              if (!service.name) return;
              if (service.name.toLowerCase().includes('play & win')) return;
              if (service.category === 'Bills' || service.category === 'Finance') return;
              if (service.category === 'Wallet' || service.name === 'Add Money' || service.title === 'Add Money') return;
              if (user?.userType === 'user' && !isKycVerified && (service.category === 'Banking' || service.category === 'Banking Services' || service.category === 'Banking Services ' || service.category === 'Merchant')) return;

              findAndPush(service);
            });

            // Add Bharat Connect B mnemonic to Bill Payments
            if (mobileGrouping['Bill Payments']) {
              const hasBillPayMnemonic = mobileGrouping['Bill Payments'].find(s => s._id === 'bharat_connect_bill_pay');
              if (!hasBillPayMnemonic) {
                mobileGrouping['Bill Payments'].push({
                  _id: 'bharat_connect_bill_pay',
                  name: 'Bill Pay',
                  category: 'Bill Payments',
                  appRoute: 'bill-payment',
                  iconUrl: '/assets/billavenue/B_mnemonic_PNG.png',
                  priority: 9999 // Lowest priority so it appears last
                });
              }
            }

            // Add Offline Money Transfer
            if (mobileGrouping['Banking']) {
              const hasOfflineMt = mobileGrouping['Banking'].find(s => s._id === 'offline_mt');
              const moneyTransferService = mobileGrouping['Banking'].find(s => s.name === 'Money Transfer');
              const offlineIconUrl = moneyTransferService ? moneyTransferService.iconUrl : '/Money Transfer.png';

              if (!hasOfflineMt) {
                mobileGrouping['Banking'].push({
                  _id: 'offline_mt',
                  name: 'Offline Money Transfer',
                  category: 'Banking',
                  appRoute: 'money-transfer?offline=true',
                  iconUrl: offlineIconUrl,
                  priority: 999
                });
              }
            }

            // Remove cashbook for simple user (or based on permissions)
            if (user?.userType !== 'retailer') {
              mobileGrouping['Merchant Services'] = mobileGrouping['Merchant Services'].filter(s => !s.name.includes('CashBook'));
            }

            const sortByPriority = (services) => {
              return [...services].sort((a, b) => {
                const pA = (a.priority === 0 || a.priority === undefined) ? Infinity : a.priority;
                const pB = (b.priority === 0 || b.priority === undefined) ? Infinity : b.priority;
                return pA - pB;
              });
            };

            let finalGrouped = {};
            Object.keys(mobileGrouping).forEach(k => {
              if (mobileGrouping[k].length > 0) {
                finalGrouped[k] = sortByPriority(mobileGrouping[k]);
              }
            });

            setGroupedServices(finalGrouped);
          } else {
            setGroupedServices({});
          }
        }
      } catch (error) {
        console.error("Failed to load services", error);
      } finally {
        setLoadingServices(false);
      }
    };

    fetchServices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isKycVerified, user?.userType]);

  // --- GET NEWS ---
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await apiService.get('/api/config/news');
        if (res.success && res.data && res.data.length > 0) {
          const newsString = res.data.map(item => item.message).join('   |   ');
          setScrollingNews(newsString);
        }
      } catch (e) {
        console.error("Fetch news error:", e);
      }
    };
    fetchNews();
  }, []);


  return (
    <div className="min-h-screen bg-gray-50 pb-12">

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* --- HEADER SECTION --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-xs font-bold text-green-700">
                {(user?.firstName || user?.name || user?.fullName || user?.username || "U").charAt(0)}
              </div>
              <p className="text-gray-500 font-medium">Hi, {user?.firstName || user?.name || user?.fullName || user?.username || "User"} {user?.lastName || ""}</p>
            </div>
          </div>

          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search services..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 ring-blue-100 text-sm shadow-sm"
            />
          </div>
        </div>

        {/* --- SCROLLING NEWS --- */}
        {scrollingNews && <MarqueeText text={scrollingNews} />}

        {/* --- MAIN GRID LAYOUT --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ====== LEFT COLUMN (Content) ====== */}
          <div className="lg:col-span-2 space-y-8">

            {/* 1. Statistics Cards (Kept Same) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-blue-600 rounded-2xl p-5 text-white shadow-lg shadow-blue-200 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Wallet size={20} className="text-blue-100" />
                    <span className="text-sm font-medium text-blue-100">Wallet</span>
                  </div>
                  <h2 className="text-2xl font-bold">₹ {walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
                  <p className="text-xs text-blue-200 mt-1">Live Balance</p>

                  {cashbackBalance > 0 && (
                    <div className="flex items-center gap-1 mt-3 bg-white/20 w-fit px-2 py-1 rounded-md">
                      <Gift size={12} className="text-yellow-300" />
                      <span className="text-[10px] font-bold text-yellow-300">
                        Cashback: ₹{Number(cashbackBalance).toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-green-500 rounded-2xl p-5 text-white shadow-lg shadow-green-200 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp size={20} className="text-green-100" />
                    <span className="text-sm font-medium text-green-100">Earnings</span>
                  </div>
                  <h2 className="text-2xl font-bold">₹ {earnings.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
                  <p className="text-xs text-green-100 mt-1">Total Commission</p>
                </div>
              </div>

              <div className="bg-orange-400 rounded-2xl p-5 text-white shadow-lg shadow-orange-200 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={20} className="text-orange-100" />
                    <span className="text-sm font-medium text-orange-100">Pending</span>
                  </div>
                  <h2 className="text-2xl font-bold">₹ 0.00</h2>
                  <p className="text-xs text-orange-100 mt-1">{pendingCount} transactions</p>
                </div>
              </div>
            </div>

            {/* 1.5. Merchant Onboarding Banner */}
            {!isKycVerified && (
              isKycSubmitted ? (
                <div className="mb-8 animate-fade-in bg-gradient-to-r from-slate-900 to-orange-900 rounded-3xl p-8 border border-orange-500/30 flex flex-col md:flex-row items-center justify-between shadow-xl">
                  <div className="mb-4 md:mb-0">
                    <h3 className="text-2xl font-bold text-white mb-2">KYC Submitted</h3>
                    <p className="text-orange-200">Your KYC is under review. Please wait for admin approval.</p>
                  </div>
                  <button
                    disabled
                    className="bg-white/20 text-white font-bold px-8 py-3 rounded-full cursor-not-allowed whitespace-nowrap"
                  >
                    Waiting for Approval
                  </button>
                </div>
              ) : (
                <div className="mb-8 animate-fade-in bg-gradient-to-r from-slate-900 to-indigo-900 rounded-3xl p-8 border border-indigo-500/30 flex flex-col md:flex-row items-center justify-between shadow-xl">
                  <div className="mb-4 md:mb-0">
                    <h3 className="text-2xl font-bold text-white mb-2">Merchant Onboarding</h3>
                    <p className="text-indigo-200">Complete your KYC to unlock all merchant & banking services.</p>
                  </div>
                  <button
                    onClick={() => navigate('/merchant-onboarding')}
                    className="bg-white text-indigo-900 font-bold px-8 py-3 rounded-full hover:bg-indigo-50 transition shadow-lg whitespace-nowrap"
                  >
                    DO KYC
                  </button>
                </div>
              )
            )}

            {/* 2. DYNAMIC SERVICES SECTION (Replaced Old Quick Actions) */}
            <div>
              {loadingServices ? (
                <div className="bg-white rounded-2xl p-12 flex justify-center items-center border border-gray-100">
                  <Loader2 className="animate-spin text-blue-600" size={30} />
                </div>
              ) : Object.keys(groupedServices).length > 0 ? (
                // LOOP THROUGH CATEGORIES (Travel, Recharge, etc.)
                Object.entries(groupedServices)
                  .sort(([catA], [catB]) => {
                    // Fixed order map
                    const orderMap = {
                      'Banking': 1,
                      'Bill Payments': 2,
                      'B2C Services': 3,
                      'Merchant Services': 4,
                      'Travel & Booking': 5,
                      'Insurance': 6
                    };

                    if (catA === pinnedCategory) return -1;
                    if (catB === pinnedCategory) return 1;

                    const indexA = orderMap[catA] || 99;
                    const indexB = orderMap[catB] || 99;

                    return indexA - indexB;
                  })
                  .map(([category, services]) => (
                    <ServiceSection
                      key={category}
                      title={category}
                      services={services}
                      isPinned={category === pinnedCategory}
                      onPin={() => setPinnedCategory(category === pinnedCategory ? null : category)}
                    />
                  ))
              ) : (
                <div className="text-center py-10 bg-white rounded-2xl border border-gray-100">
                  <p className="text-gray-400">No services available</p>
                </div>
              )}

            </div>

            {/* 3. Recent Transactions List (Kept Same) */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-800">Recent Transactions</h3>
                <button onClick={() => navigate('/wallet')} className="text-sm text-blue-600 font-semibold hover:underline">
                  View All
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="text-left text-gray-500 text-xs uppercase bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 rounded-l-lg">Transact</th>
                      <th className="px-4 py-3">Time</th>
                      <th className="px-4 py-3 text-right rounded-r-lg">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {recentTxns.length > 0 ? recentTxns.map((tx) => (
                      <tr key={tx._id} className="group hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => navigate('/wallet')}>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600">
                              {tx.walletTransactionType === 'credit' ? <TrendingUp size={20} className="text-green-500" /> : <Smartphone size={20} className="text-blue-500" />}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-gray-800">{tx.transactionType?.replace(/_/g, ' ') || "Transaction"}</p>
                              <p className="text-xs text-gray-400 capitalize">{tx.description?.slice(0, 30)}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-xs font-medium text-gray-500">{new Date(tx.createdAt).toLocaleString()}</p>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <p className={`text-sm font-bold ${tx.walletTransactionType === 'credit' ? 'text-green-600' : 'text-gray-800'}`}>
                            {tx.walletTransactionType === 'credit' ? '+ ' : '- '}₹{tx.amount?.toLocaleString()}
                          </p>
                          <p className={`text-xs mt-0.5 capitalize font-medium ${tx.status === 'success' ? 'text-green-500' : tx.status === 'failed' ? 'text-red-500' : 'text-orange-500'}`}>
                            {tx.status}
                          </p>
                        </td>
                      </tr>
                    )) : (
                      <tr><td colSpan="3" className="text-center text-gray-500 py-8 text-sm">No recent transactions</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* ====== RIGHT COLUMN (Sidebar - Kept Same) ====== */}
          <div className="lg:col-span-1 space-y-8">

            {/* 1. My Profile Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-6">My Profile</h3>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-green-100 p-0.5">
                  {user?.avatar ? (
                    <img src={user.avatar} className="w-full h-full object-cover rounded-full" alt="Profile" onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} />
                  ) : (
                    <div className="w-full h-full bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-xl">
                      {(user?.firstName || user?.name || user?.fullName || user?.username || "U").charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Hi, {user?.firstName || user?.name || user?.fullName || user?.username || "User"}</h4>
                  {isKycVerified ? (
                    <div className="flex items-center gap-1 mt-1">
                      <CheckCircle size={14} className="text-green-500" fill="currentColor" color="white" />
                      <span className="text-xs font-bold text-green-600">KYC Verified</span>
                    </div>
                  ) : isKycSubmitted ? (
                    <div className="flex items-center gap-1 mt-1">
                      <Clock size={14} className="text-orange-500" />
                      <span className="text-xs font-bold text-orange-600">Waiting for Approval</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 mt-1">
                      <AlertCircle size={14} className="text-red-500" />
                      <span className="text-xs font-bold text-red-600">KYC Pending</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div>
                  <p className="text-xs text-gray-400">Email</p>
                  <p className="text-sm font-medium text-gray-600 truncate">{user?.email}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Mobile</p>
                  <p className="text-sm font-medium text-gray-600">+91 {user?.mobile}</p>
                </div>
              </div>

              <button onClick={() => navigate('/profile')} className="w-full border border-gray-200 text-gray-700 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-50 transition">
                View Profile
              </button>
            </div>

            {/* 2. Notifications Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-800">Notifications</h3>
                <div className="flex gap-4">
                  <span onClick={handleMarkAllAsRead} className="text-xs text-blue-600 font-bold cursor-pointer hover:underline">Mark all as read</span>
                  <span onClick={handleClearAllNotifications} className="text-xs text-red-600 font-bold cursor-pointer hover:underline">Clear all</span>
                </div>
              </div>

              <div className="space-y-6">
                {notifications.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-4">No new notifications</p>
                ) : (
                  notifications.map((notif) => (
                    <div key={notif._id} className={`flex gap-4 ${notif.read ? 'opacity-60' : ''}`}>
                      <div className="w-8 h-8 rounded-full bg-blue-50 flex-shrink-0 flex items-center justify-center mt-1">
                        <Bell size={14} className="text-blue-600" />
                      </div>
                      <div>
                        <h5 className="text-sm font-bold text-gray-800">{notif.title}</h5>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed whitespace-pre-line">
                          {notif.body ? notif.body.replace(/\\n/g, '\n') : ''}
                        </p>
                        <p className="text-[10px] text-gray-400 mt-1">{formatTimeAgo(notif.createdAt)}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;