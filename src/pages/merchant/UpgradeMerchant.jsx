import React, { useState, useEffect } from 'react';
import { ChevronLeft, Zap, CheckCircle, ShieldCheck, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import apiService from '../../services/apiService';
import { useAuth } from '../../context/AuthContext';

const HIERARCHY_TIERS = [
  'user',
  'retailer',
  'area_distributor',
  'master_distributor',
  'whitelabel'
];

const TIER_LABELS = {
  user: 'General User',
  retailer: 'Retailer',
  area_distributor: 'Area Distributor',
  master_distributor: 'Master Distributor',
  whitelabel: 'Whitelabel'
};

const UpgradeMerchant = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [fetchingStatus, setFetchingStatus] = useState(true);
  const [pendingRequest, setPendingRequest] = useState(null);
  const userType = user?.userType || 'retailer';
  const currIndex = HIERARCHY_TIERS.indexOf(userType);
  const nextTier = currIndex !== -1 && currIndex < HIERARCHY_TIERS.length - 1 ? HIERARCHY_TIERS[currIndex + 1] : 'area_distributor';

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        setFetchingStatus(true);
        const res = await apiService.get('/api/user/upgrade-status');
        if (res.success && res.data?.length > 0) {
          const latestRequest = res.data[0];
          if (latestRequest.status === 'PENDING') {
            setPendingRequest(latestRequest);
          }
        }
      } catch (error) {
        console.error('Failed to fetch upgrade status', error);
      } finally {
        setFetchingStatus(false);
      }
    };
    fetchStatus();
  }, []);

  const handleUpgrade = async () => {
    try {
      setLoading(true);
      const res = await apiService.post('/api/user/upgrade-request', { requestedType: nextTier });
      if (res.success) {
        toast.success('Your upgrade request has been submitted successfully.');
        setPendingRequest(res.data);
      } else {
        toast.error(res.message || 'Failed to submit request.');
      }
    } catch (error) {
      toast.error('An unexpected error occurred while communicating with the server.');
    } finally {
      setLoading(false);
    }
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
            <h1 className="text-2xl font-bold text-gray-900">Upgrade to Super Merchant</h1>
            <p className="text-gray-500 text-sm mt-1">Unlock premium features and higher commissions</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Features Column */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-200">
                <Star size={32} className="text-white fill-white" />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-2">Super Merchant</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Take your business to the next level with our premium merchant tier. Enjoy exclusive benefits designed to maximize your earnings.
              </p>
              
              <ul className="space-y-4">
                {[
                  'Higher Commission Rates',
                  'Downline Management',
                  'Premium Support Access'
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0">
                      <CheckCircle size={18} className="text-green-500" />
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Checkout Column */}
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <ShieldCheck size={24} className="text-blue-400" />
                <span className="text-sm font-bold tracking-widest text-gray-400 uppercase">Secure Upgrade</span>
              </div>
              
              {pendingRequest ? (
                <div className="text-center py-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-500/20 text-yellow-500 mb-4">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-white">Upgrade Pending</h3>
                  <p className="text-gray-400 text-sm">You have an active request to upgrade to <strong className="text-white">{TIER_LABELS[pendingRequest.requestedType]}</strong>. Please wait for an administrator to review your application.</p>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <p className="text-gray-300 mb-2">You are applying to upgrade your account to Super Merchant.</p>
                    <p className="text-sm text-gray-400">By upgrading, you will unlock higher commission rates, premium support, and exclusive merchant features.</p>
                  </div>

                  <button
                    onClick={handleUpgrade}
                    disabled={loading || fetchingStatus}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>Processing <Zap className="animate-pulse" size={20} /></>
                    ) : (
                      <>Upgrade to {TIER_LABELS[nextTier] || 'Super Merchant'} <Zap size={20} /></>
                    )}
                  </button>
                </>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default UpgradeMerchant;
