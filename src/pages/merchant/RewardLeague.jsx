import React, { useState, useEffect } from 'react';
import { ChevronLeft, Trophy, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import apiService from '../../services/apiService';

const roleLabel = {
  user: "User",
  retailer: "Retailer",
  area_distributor: "Distributor",
  master_distributor: "Master Distributor",
  whitelabel: "Whitelabel",
};

const formatAmount = (amount) => {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  } else if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return `₹${amount}`;
};

const getRankColor = (rank) => {
  if (rank === 1) return 'text-yellow-400';
  if (rank === 2) return 'text-gray-400';
  if (rank === 3) return 'text-amber-600';
  return 'text-gray-400';
};

const RewardLeague = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await apiService.get('/api/user/reward-league');
        if (res.success) {
          setData(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch reward league', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={32} />
        <p className="text-gray-500 font-medium">Loading your rewards...</p>
      </div>
    );
  }

  const currentUser = data?.currentUser;
  const leaderboard = data?.leaderboard || [];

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
            <h1 className="text-2xl font-bold text-gray-900">Reward League</h1>
          </div>
        </div>

        {/* Header Banner */}
        <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-lg flex flex-col items-center mb-8">
          <Trophy size={48} className="text-yellow-400 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Transaction Leaderboard</h2>
          <p className="text-blue-100 text-sm">Top performers based on total transactions</p>
        </div>

        {/* Current User Card */}
        {currentUser && !leaderboard.some(e => e.isCurrentUser) && (
          <div className="bg-blue-50 rounded-2xl p-6 mb-8 border border-blue-100 flex flex-col items-center">
            <h3 className="text-lg font-bold text-blue-600 mb-6">Your Ranking</h3>
            <div className="flex justify-around w-full max-w-lg">
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black text-gray-900">#{currentUser.rank}</span>
                <span className="text-xs text-gray-500 mt-1 uppercase font-bold tracking-wider">Rank</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black text-gray-900">{formatAmount(currentUser.totalAmount)}</span>
                <span className="text-xs text-gray-500 mt-1 uppercase font-bold tracking-wider">Total</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-2xl font-black text-gray-900">{currentUser.transactionCount}</span>
                <span className="text-xs text-gray-500 mt-1 uppercase font-bold tracking-wider">Transactions</span>
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard List */}
        {leaderboard.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-sm flex flex-col items-center">
            <Trophy size={64} className="text-gray-300 mb-4" />
            <p className="text-gray-500 font-medium">No transactions yet. Start transacting to climb the league!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {leaderboard.map((item) => (
              <div 
                key={item.userId} 
                className={`bg-white rounded-2xl p-4 sm:p-6 border flex items-center shadow-sm ${
                  item.isCurrentUser ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-gray-100 hover:border-gray-200'
                } transition-colors`}
              >
                {/* Rank */}
                <div className="w-12 sm:w-16 flex justify-center shrink-0">
                  {item.rank <= 3 ? (
                    <Trophy size={28} className={getRankColor(item.rank)} />
                  ) : (
                    <span className="text-xl font-bold text-gray-400">#{item.rank}</span>
                  )}
                </div>

                {/* User Info */}
                <div className="flex-1 ml-4 truncate">
                  <h4 className="font-bold text-gray-900 truncate">
                    {item.name} {item.isCurrentUser && <span className="text-blue-500 text-sm ml-1">(You)</span>}
                  </h4>
                  <p className="text-sm text-gray-500">{roleLabel[item.userType] || item.userType}</p>
                </div>

                {/* Stats */}
                <div className="text-right ml-4 shrink-0">
                  <div className="font-black text-blue-600 text-lg">
                    {formatAmount(item.totalAmount)}
                  </div>
                  <div className="text-xs text-gray-500 font-medium">
                    {item.transactionCount} txns
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default RewardLeague;
