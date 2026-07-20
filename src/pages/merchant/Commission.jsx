import React, { useState, useEffect } from 'react';
import { Loader2, TrendingUp, DollarSign, Award, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import apiService from '../../services/apiService';

const Commission = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [commissionList, setCommissionList] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCommission = async () => {
      try {
        const [statsRes, listRes] = await Promise.all([
          apiService.get('/api/user/commission-stats'),
          apiService.get('/api/commission/list')
        ]);
        if (statsRes.success) {
          setStats(statsRes.data);
        }
        if (listRes.success) {
          setCommissionList(listRes.data);
        }
      } catch (err) {
        console.error('Failed to fetch commission data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCommission();
  }, []);

  const renderOperatorRows = (categoryData, categoryName, smRate) => {
    if (!categoryData || Object.keys(categoryData).length === 0) return null;
    
    return (
      <React.Fragment>
        <tr className="bg-gray-100/50">
          <td colSpan="3" className="px-4 py-2 font-bold text-gray-700">{categoryName}</td>
        </tr>
        {Object.entries(categoryData).map(([name, info]) => (
          <tr key={name} className="hover:bg-gray-50/50 transition border-b border-gray-50 last:border-0">
            <td className="px-4 py-3 pl-8 font-medium text-gray-600">
              {name}
            </td>
            <td className="px-4 py-3 font-bold text-gray-900">{info.commission}{info.symbol}</td>
            <td className="px-4 py-3 text-right font-medium text-green-600">{smRate}</td>
          </tr>
        ))}
      </React.Fragment>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12 pt-6 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition"
          >
            <ChevronLeft size={20} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Commission</h1>
            <p className="text-gray-500 text-sm mt-1">Track your earnings and tier status</p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <Loader2 className="animate-spin text-blue-600" size={32} />
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Total Earnings */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-3xl p-6 text-white shadow-xl shadow-blue-200 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      <DollarSign size={24} className="text-white" />
                    </div>
                    <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold backdrop-blur-sm border border-white/20">
                      Lifetime
                    </span>
                  </div>
                  <p className="text-blue-100 text-sm font-medium mb-1">Total Commission Earned</p>
                  <h2 className="text-4xl font-black">₹ {stats?.lifetimeEarned?.toLocaleString(undefined, { minimumFractionDigits: 2 }) || '0.00'}</h2>
                </div>
              </div>

              {/* Tier Status */}
              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl shadow-gray-200/50 flex flex-col justify-between group hover:scale-[1.02] transition-transform duration-300">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
                      <Award size={24} className="text-orange-500" />
                    </div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Current Tier</span>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 capitalize">{user?.userType || 'Retailer'}</h3>
                  <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                    You are currently earning standard commissions. Upgrade to Super Merchant for higher rates and better margins.
                  </p>
                </div>
                <button 
                  onClick={() => navigate('/merchant/upgrade')}
                  className="mt-6 w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition shadow-lg shadow-gray-900/20"
                >
                  Upgrade Tier
                </button>
              </div>

            </div>

            {/* Commission Structure Table */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl shadow-gray-200/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <TrendingUp size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Commission Structure</h3>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-500 uppercase bg-gray-50/50 rounded-lg">
                    <tr>
                      <th className="px-4 py-3 rounded-l-xl font-bold">Service</th>
                      <th className="px-4 py-3 font-bold">Your Rate</th>
                      <th className="px-4 py-3 rounded-r-xl font-bold text-right">Super Merchant Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {renderOperatorRows(commissionList?.mobile, 'Mobile Recharge', 'Up to 4.0%')}
                    {renderOperatorRows(commissionList?.dth, 'DTH Recharge', 'Up to 3.5%')}
                    {renderOperatorRows(commissionList?.aeps, 'AePS Withdrawal', 'Up to ₹12 / tx')}
                    {renderOperatorRows(commissionList?.bbps, 'Bill Payment (BBPS)', 'Up to ₹5 / bill')}
                    {renderOperatorRows(commissionList?.dmt, 'Domestic Money Transfer', 'Up to ₹0')}
                    {renderOperatorRows(commissionList?.pan, 'PAN Card Services', 'Up to ₹5')}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Commission;
