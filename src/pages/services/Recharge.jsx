import React, { useState, useEffect } from 'react';
import { Smartphone, Tv, Search, Loader2 } from 'lucide-react';
import apiService from '../../services/apiService';
import toast from 'react-hot-toast';

const Recharge = () => {
  const [activeTab, setActiveTab] = useState('MOBILE'); // MOBILE or DTH
  const [number, setNumber] = useState('');
  const [operator, setOperator] = useState('');
  const [amount, setAmount] = useState('');
  
  const [operators, setOperators] = useState([]);
  const [loadingOperators, setLoadingOperators] = useState(false);
  const [isRecharging, setIsRecharging] = useState(false);

  useEffect(() => {
    fetchOperators(activeTab);
  }, [activeTab]);

  const fetchOperators = async (type) => {
    setLoadingOperators(true);
    try {
      // If the backend has a unified endpoint or separate ones
      const endpoint = type === 'MOBILE' ? '/api/recharge/mobile/operators' : '/api/recharge/dth/operators';
      const response = await apiService.get(endpoint);
      
      // Handle the response structure (assuming response.data or response is an array)
      if (response && response.data) {
        setOperators(response.data);
      } else if (Array.isArray(response)) {
        setOperators(response);
      }
    } catch (error) {
      console.error('Failed to fetch operators', error);
      // Fallback for UI if API is not fully implemented
      setOperators(type === 'MOBILE' ? [
        { key: 'JIO', name: 'Jio' }, { key: 'AIRTEL', name: 'Airtel' }, { key: 'VI', name: 'Vi' }, { key: 'BSNL', name: 'BSNL' }
      ] : [
        { key: 'TATA', name: 'Tata Play' }, { key: 'DISH', name: 'Dish TV' }, { key: 'SUN', name: 'Sun Direct' }
      ]);
    }
    setLoadingOperators(false);
  };

  const handleRecharge = async () => {
    if (!number || !operator || !amount) {
      return toast.error('Please fill all fields');
    }

    setIsRecharging(true);
    try {
      const endpoint = `/api/recharge/mobile/recharge_request?number=${number}&amount=${amount}&operator=${operator}&type=wallet`;
      
      const response = await apiService.get(endpoint);
      toast.success(response?.message || 'Recharge Successful!');
      
      // Reset form on success
      setNumber('');
      setAmount('');
      setOperator('');
    } catch (error) {
      toast.error(error?.message || 'Recharge failed. Please try again.');
    }
    setIsRecharging(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Recharge Center</h1>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-100">
            <button 
              onClick={() => setActiveTab('MOBILE')}
              className={`flex-1 py-4 flex items-center justify-center gap-2 font-bold transition ${activeTab === 'MOBILE' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Smartphone size={20} /> Mobile Prepaid
            </button>
            <button 
              onClick={() => setActiveTab('DTH')}
              className={`flex-1 py-4 flex items-center justify-center gap-2 font-bold transition ${activeTab === 'DTH' ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Tv size={20} /> DTH Recharge
            </button>
          </div>

          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Form Side */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {activeTab === 'MOBILE' ? 'Mobile Number' : 'Subscriber ID'}
                </label>
                <input 
                  type="text" 
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  placeholder={activeTab === 'MOBILE' ? "Enter 10 digit number" : "Enter Customer ID"}
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Operator</label>
                <select 
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 ring-blue-500 bg-white"
                  value={operator}
                  onChange={(e) => setOperator(e.target.value)}
                  disabled={loadingOperators}
                >
                  <option value="">{loadingOperators ? 'Loading...' : 'Select Operator'}</option>
                  {operators.map((op, idx) => (
                    <option key={op.key || op.id || idx} value={op.key || op.id || op.name}>
                      {op.name || op.operatorName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="₹ Enter Amount"
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 ring-blue-500"
                />
              </div>

              <button 
                onClick={handleRecharge}
                disabled={isRecharging}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
              >
                {isRecharging ? <Loader2 size={20} className="animate-spin" /> : 'Proceed to Recharge'}
              </button>
            </div>

            {/* Plans / Offers Side */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                <Search size={16} /> Recommended Plans
              </h3>
              
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:border-blue-400">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-gray-800">₹ {activeTab === 'MOBILE' ? '299' : '350'}</span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Best Value</span>
                    </div>
                    <p className="text-xs text-gray-500">
                      {activeTab === 'MOBILE' 
                        ? "1.5GB/day data • Unlimited Calls • 100 SMS/day • 28 Days Validity"
                        : "Hindi Gold Pack • 250+ Channels • 30 Days Validity"
                      }
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recharge;