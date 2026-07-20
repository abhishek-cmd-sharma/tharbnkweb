import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { QrCode, Smartphone, IndianRupee, Loader2, CheckCircle, XCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '../../services/apiService';

const UpiCashWithdrawal = () => {
  const location = useLocation();
  const isUpiQr = location.pathname.includes('/upi-qr');
  useAuth();
  const [amount, setAmount] = useState('');
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState([]);
  
  // QR State
  const [qrData, setQrData] = useState(null); // { reference, ipayId, qrString, status }
  const [pollStatus, setPollStatus] = useState(null); // 'PENDING', 'SUCCESS', 'FAILED'
  
  const pollIntervalRef = useRef(null);

  useEffect(() => {
    fetchTransactions();
    return () => stopPolling();
  }, []);

  const fetchTransactions = async () => {
    try {
      const data = await apiService.get('/api/upi-cash-withdrawal/transactions', { limit: 10 });
      if (data.success) {
        setTransactions(data.data);
      }
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
    }
  };

  const handleGenerateQr = async (e) => {
    e.preventDefault();
    if (!amount || amount < 100) return toast.error("Minimum withdrawal amount is ₹100");
    if (!mobile || mobile.length < 10) return toast.error("Please enter a valid mobile number");

    setLoading(true);
    setQrData(null);
    setPollStatus(null);
    stopPolling();

    try {
      const payload = {
        amount: Number(amount),
        mobile,
        latitude: 28.50937,
        longitude: 77.29727
      };

      const data = await apiService.post('/api/upi-cash-withdrawal/generate-qr', payload);

      if (data.success) {
        setQrData(data.data);
        setPollStatus('PENDING');
        startPolling(data.data.reference, data.data.ipayId);
        toast.success("QR Code Generated Successfully");
      } else {
        toast.error(data.message || "Failed to generate QR");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Network error while generating QR");
    } finally {
      setLoading(false);
    }
  };

  const startPolling = (reference, ipayId) => {
    pollIntervalRef.current = setInterval(async () => {
      try {
        const data = await apiService.post('/api/upi-cash-withdrawal/status', { reference, ipayId });
        
        if (data.success && data.data) {
          const status = data.data.status;
          if (status === 'SUCCESS' || status === 'FAILED') {
            setPollStatus(status);
            stopPolling();
            fetchTransactions();
            
            if (status === 'SUCCESS') toast.success("Payment Received Successfully!");
            if (status === 'FAILED') toast.error("Payment Failed");
          }
        }
      } catch (err) {
        console.error("Polling error:", err);
      }
    }, 4000);
  };

  const stopPolling = () => {
    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current);
      pollIntervalRef.current = null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            {isUpiQr ? 'UPI QR' : 'UPI Cash Withdrawal'}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {isUpiQr ? 'Generate a UPI QR code to receive payments directly into your wallet.' : 'Generate a UPI QR code for customers to scan and pay. You give them cash in return.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Action Area */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 sm:p-8">
                <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <QrCode className="text-blue-600" /> Generate QR
                </h2>
                
                <form onSubmit={handleGenerateQr} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Withdrawal Amount (₹)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <IndianRupee size={18} className="text-slate-400" />
                      </div>
                      <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="e.g. 500"
                        className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none text-slate-900 font-medium"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Customer Mobile Number</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Smartphone size={18} className="text-slate-400" />
                      </div>
                      <input 
                        type="tel" 
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="10-digit mobile number"
                        maxLength="10"
                        className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none text-slate-900 font-medium"
                        required
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading || pollStatus === 'PENDING'}
                    className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <QrCode size={20} />}
                    {loading ? "Generating..." : "Generate QR Code"}
                  </button>
                </form>
              </div>
            </div>

          </div>

          {/* QR Display Area */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 h-full flex flex-col items-center justify-center p-8 min-h-[400px]">
              
              {!qrData ? (
                <div className="text-center max-w-sm">
                  <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <QrCode size={40} className="text-blue-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Ready to Scan</h3>
                  <p className="text-slate-500 text-sm">Enter the amount and mobile number to generate a secure UPI QR code for your customer.</p>
                </div>
              ) : (
                <div className="w-full max-w-md flex flex-col items-center animate-in zoom-in duration-300">
                  
                  {/* Status Badges */}
                  {pollStatus === 'PENDING' && (
                    <div className="mb-6 flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-2 rounded-full font-semibold text-sm border border-amber-200">
                      <Loader2 size={16} className="animate-spin" /> Waiting for payment...
                    </div>
                  )}
                  {pollStatus === 'SUCCESS' && (
                    <div className="mb-6 flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full font-semibold text-sm border border-emerald-200">
                      <CheckCircle size={16} /> Payment Successful
                    </div>
                  )}
                  {pollStatus === 'FAILED' && (
                    <div className="mb-6 flex items-center gap-2 bg-rose-50 text-rose-700 px-4 py-2 rounded-full font-semibold text-sm border border-rose-200">
                      <XCircle size={16} /> Payment Failed
                    </div>
                  )}

                  {/* QR Image */}
                  <div className={`relative bg-white p-4 rounded-2xl border-2 shadow-sm mb-6 transition-all ${pollStatus === 'SUCCESS' ? 'border-emerald-400' : pollStatus === 'FAILED' ? 'border-rose-400' : 'border-blue-200'}`}>
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrData.qrString)}`} 
                      alt="UPI QR Code" 
                      className={`w-64 h-64 object-contain ${pollStatus !== 'PENDING' ? 'opacity-30' : ''}`}
                    />
                    
                    {/* Overlay for non-pending states */}
                    {pollStatus === 'SUCCESS' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                         <div className="bg-emerald-500 text-white rounded-full p-4 shadow-lg">
                           <CheckCircle size={48} />
                         </div>
                      </div>
                    )}
                    {pollStatus === 'FAILED' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                         <div className="bg-rose-500 text-white rounded-full p-4 shadow-lg">
                           <XCircle size={48} />
                         </div>
                      </div>
                    )}
                  </div>

                  <div className="text-center space-y-1">
                    <p className="text-slate-500 text-sm">Scan and pay to withdraw cash</p>
                    <p className="text-3xl font-black text-slate-900 flex items-center justify-center gap-1">
                      ₹{Number(qrData.amount).toFixed(2)}
                    </p>
                    <p className="text-xs text-slate-400 mt-2 font-mono break-all">Ref: {qrData.reference}</p>
                  </div>
                  
                  {pollStatus === 'SUCCESS' && (
                    <button 
                      onClick={() => { setQrData(null); setAmount(''); setMobile(''); }}
                      className="mt-8 text-blue-600 font-semibold hover:underline"
                    >
                      Generate New QR
                    </button>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Transactions History */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Clock size={18} className="text-slate-400" /> Recent Transactions
            </h3>
            <button onClick={fetchTransactions} className="text-blue-600 hover:text-blue-800 text-sm font-semibold">
              Refresh
            </button>
          </div>
          <div className="overflow-x-auto">
            {transactions.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-sm">
                No recent transactions found.
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 font-medium">
                  <tr>
                    <th className="px-6 py-4">Reference ID</th>
                    <th className="px-6 py-4">Date & Time</th>
                    <th className="px-6 py-4">Mobile</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {transactions.map((txn) => (
                    <tr key={txn._id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs text-slate-500">{txn.reference}</td>
                      <td className="px-6 py-4 text-slate-600">{new Date(txn.createdAt).toLocaleString()}</td>
                      <td className="px-6 py-4 text-slate-600">{txn.mobile}</td>
                      <td className="px-6 py-4 font-bold text-slate-900">₹{txn.amount}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider
                          ${txn.status === 'SUCCESS' ? 'bg-emerald-100 text-emerald-700' : 
                            txn.status === 'FAILED' ? 'bg-rose-100 text-rose-700' : 
                            'bg-amber-100 text-amber-700'}`}>
                          {txn.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default UpiCashWithdrawal;
