import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  ArrowLeftRight, Landmark, Loader2, 
  CheckCircle2, PlusCircle, ShieldCheck, 
  Check, Building, Upload
} from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '../services/apiService';
import { useNavigate } from 'react-router-dom';

const TransferToBank = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [walletBalance, setWalletBalance] = useState(user?.walletBalance || 0);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [transferMode, setTransferMode] = useState('IMPS'); // IMPS, NEFT, RTGS
  
  const [verifiedBanks, setVerifiedBanks] = useState([]);
  const [selectedBank, setSelectedBank] = useState(null);
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // --- Add Bank Form States ---
  const [showAddBankModal, setShowAddBankModal] = useState(false);
  const [bankDetails, setBankDetails] = useState({
    bankName: '',
    accountNumber: '',
    confirmAccountNumber: '',
    ifsc: '',
    accountHolder: ''
  });
  const [proofBase64, setProofBase64] = useState(null);
  const [proofName, setProofName] = useState('');
  const [proofType, setProofType] = useState('');
  const [addBankLoading, setAddBankLoading] = useState(false);

  useEffect(() => {
    fetchWalletBalance();
    fetchVerifiedBanks();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchWalletBalance = async () => {
    try {
      const data = await apiService.get('/api/wallet/balance');
      if (data.success) {
        setWalletBalance(data.data.balance || 0);
        // Sync context
        const updatedUser = { ...user, walletBalance: data.data.balance };
        login(updatedUser, localStorage.getItem('TharBnk_token'));
      }
    } catch (err) {
      console.error("Failed to fetch balance:", err);
    }
  };

  const fetchVerifiedBanks = async () => {
    setLoading(true);
    try {
      const data = await apiService.get('/api/wallet/verified-banks');
      if (data.success && data.data?.banks) {
        setVerifiedBanks(data.data.banks);
        if (data.data.banks.length > 0) {
          setSelectedBank(data.data.banks[0]);
        }
      }
    } catch (err) {
      console.error("Failed to fetch verified banks:", err);
      toast.error("Failed to load linked bank accounts");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProofName(file.name);
      setProofType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProofBase64(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddBankSubmit = async (e) => {
    e.preventDefault();
    const { bankName, accountNumber, confirmAccountNumber, ifsc, accountHolder } = bankDetails;

    if (!bankName || !accountNumber || !confirmAccountNumber || !ifsc || !accountHolder) {
      return toast.error("All fields are required");
    }
    if (accountNumber !== confirmAccountNumber) {
      return toast.error("Account numbers do not match");
    }
    if (!proofBase64) {
      return toast.error("Please upload passbook/canceled cheque photo as proof");
    }

    setAddBankLoading(true);
    try {
      // 1. Upload proof
      const uploadData = await apiService.post('/api/upload/cloudinary-base64', {
        file: proofBase64,
        fileName: proofName || 'bank_proof.jpg',
        mimeType: proofType || 'image/jpeg'
      });

      if (!uploadData.success || !uploadData.secure_url) {
        throw new Error(uploadData.message || "Failed to upload bank proof");
      }

      // 2. Register Bank
      const payload = {
        bankName,
        accountNumber,
        ifsc: ifsc.toUpperCase(),
        accountHolder,
        bankProofUrl: uploadData.secure_url
      };

      const data = await apiService.post('/api/wallet/verify-bank', payload);
      if (data.success !== false) {
        toast.success("Bank account submitted for approval!");
        setShowAddBankModal(false);
        setBankDetails({
          bankName: '',
          accountNumber: '',
          confirmAccountNumber: '',
          ifsc: '',
          accountHolder: ''
        });
        setProofBase64(null);
        setProofName('');
        fetchVerifiedBanks();
      } else {
        throw new Error(data.message || "Failed to add bank account");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Failed to link bank account");
    } finally {
      setAddBankLoading(false);
    }
  };

  const handleTransfer = async () => {
    if (!selectedBank) {
      return toast.error("Please select a verified bank account");
    }
    if (!withdrawAmount || isNaN(withdrawAmount) || parseFloat(withdrawAmount) <= 0) {
      return toast.error("Please enter a valid amount");
    }
    if (parseFloat(withdrawAmount) > walletBalance) {
      return toast.error("Insufficient wallet balance");
    }

    setSubmitting(true);
    try {
      const payload = {
        amount: parseFloat(withdrawAmount),
        accountNumber: selectedBank.accountNumber,
        ifsc: selectedBank.ifsc,
        accountHolder: selectedBank.accountHolder,
        mode: transferMode.toLowerCase()
      };

      const data = await apiService.post('/api/wallet/transfer-to-bank', payload);
      if (data.success !== false) {
        toast.success("Settlement request submitted successfully!");
        setWithdrawAmount('');
        fetchWalletBalance();
      } else {
        throw new Error(data.message || "Transfer failed");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Settlement request failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <ArrowLeftRight className="text-blue-600" /> Wallet Payout / Settlement
            </h1>
            <p className="mt-2 text-sm text-slate-500">Transfer funds from your wallet directly to your verified bank account.</p>
          </div>
          <button 
            onClick={() => navigate('/wallet')}
            className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline"
          >
            ← Add Funds
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Settlement Form */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Balance Card */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10">
                <Landmark size={150} />
              </div>
              <p className="opacity-80 text-sm font-medium mb-1">Withdrawable Balance</p>
              <h2 className="text-4xl font-extrabold">₹ {walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
              <div className="mt-6 pt-4 border-t border-white/20 text-xs opacity-75 flex justify-between items-center font-mono">
                <span>Account ID: {user?.memberId || "N/A"}</span>
                <button onClick={fetchWalletBalance} className="hover:underline">Refresh</button>
              </div>
            </div>

            {/* Payout Input Card */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Amount to Withdraw (₹)</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-slate-400 font-bold text-lg">₹</span>
                  <input 
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="block w-full pl-9 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all outline-none text-slate-900 font-bold text-lg"
                  />
                </div>
              </div>

              {/* Mode Selection */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Select Payout Mode</label>
                <div className="grid grid-cols-2 gap-3">
                  {['IMPS', 'NEFT'].map((m) => (
                    <button
                      key={m}
                      onClick={() => setTransferMode(m)}
                      className={`py-3 rounded-xl font-bold text-sm border transition-all ${
                        transferMode === m 
                          ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {transferMode === 'IMPS' && '⚡ Instant Payout Settlement 24/7'}
                  {transferMode === 'NEFT' && '🕒 Settlement in 2-4 Hours (Working days)'}
                </p>
              </div>

              <button 
                onClick={handleTransfer}
                disabled={submitting || !selectedBank || !withdrawAmount}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? <Loader2 className="animate-spin" /> : <ArrowLeftRight size={18} />}
                {submitting ? "Processing..." : "Transfer to Bank"}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-semibold uppercase tracking-wider">
                <ShieldCheck size={14} className="text-green-500" /> Secure Encryption & NPCI Guard
              </div>
            </div>

          </div>

          {/* Right Column: Linked Bank Accounts */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col h-full min-h-[400px]">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Landmark size={20} className="text-slate-400" /> Linked Bank Accounts
                </h3>
                <button 
                  onClick={() => setShowAddBankModal(true)}
                  className="flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-800"
                >
                  <PlusCircle size={16} /> Link Bank Account
                </button>
              </div>

              {loading ? (
                <div className="flex-1 flex flex-col items-center justify-center text-slate-500 gap-2">
                  <Loader2 className="animate-spin text-blue-600" /> Loading verified accounts...
                </div>
              ) : verifiedBanks.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                  <div className="bg-slate-100 p-4 rounded-full text-slate-400 mb-4">
                    <Building size={32} />
                  </div>
                  <h4 className="text-base font-bold text-slate-700 mb-1">No linked accounts</h4>
                  <p className="text-sm text-slate-400 max-w-sm">Please link your bank account to initiate payout/settlement requests.</p>
                </div>
              ) : (
                <div className="space-y-4 flex-1">
                  {verifiedBanks.map((bank) => (
                    <div 
                      key={bank._id}
                      onClick={() => setSelectedBank(bank)}
                      className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                        selectedBank?._id === bank._id 
                          ? 'border-blue-600 bg-blue-50/20 shadow-sm'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
                          <Building size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 text-sm sm:text-base">{bank.bankName}</h4>
                          <p className="text-xs sm:text-sm font-semibold text-slate-500 font-mono">A/C: {bank.accountNumber}</p>
                          <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">IFSC: {bank.ifsc} • {bank.accountHolder}</p>
                        </div>
                      </div>

                      {selectedBank?._id === bank._id && (
                        <div className="bg-blue-600 text-white rounded-full p-1 shadow-sm">
                          <Check size={16} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

            </div>

          </div>

        </div>

      </div>

      {/* Add Bank Modal */}
      {showAddBankModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-lg overflow-hidden my-8 animate-in zoom-in duration-200">
            
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <PlusCircle className="text-blue-600" /> Link Bank Account
              </h3>
              <button 
                onClick={() => setShowAddBankModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xl font-bold p-1"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleAddBankSubmit} className="p-6 space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Account Holder Name</label>
                <input 
                  type="text"
                  required
                  value={bankDetails.accountHolder}
                  onChange={(e) => setBankDetails({...bankDetails, accountHolder: e.target.value})}
                  placeholder="Enter name as per bank record"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Bank Name</label>
                <input 
                  type="text"
                  required
                  value={bankDetails.bankName}
                  onChange={(e) => setBankDetails({...bankDetails, bankName: e.target.value})}
                  placeholder="e.g. State Bank of India"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Account Number</label>
                  <input 
                    type="password"
                    required
                    value={bankDetails.accountNumber}
                    onChange={(e) => setBankDetails({...bankDetails, accountNumber: e.target.value.replace(/\D/g, '')})}
                    placeholder="Enter account number"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-600 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Confirm Account No</label>
                  <input 
                    type="text"
                    required
                    value={bankDetails.confirmAccountNumber}
                    onChange={(e) => setBankDetails({...bankDetails, confirmAccountNumber: e.target.value.replace(/\D/g, '')})}
                    placeholder="Re-enter account number"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-600 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">IFSC Code</label>
                <input 
                  type="text"
                  required
                  value={bankDetails.ifsc}
                  onChange={(e) => setBankDetails({...bankDetails, ifsc: e.target.value.toUpperCase()})}
                  placeholder="e.g. SBIN0001234"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-600 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Bank Proof (Cheque / Passbook)</label>
                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-4 text-center hover:bg-slate-50 cursor-pointer relative transition-all">
                  <input 
                    type="file" 
                    required
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  {proofBase64 ? (
                    <div className="flex items-center justify-center gap-2 text-green-600 font-semibold truncate text-sm">
                      <CheckCircle2 size={18} />
                      <span className="truncate">{proofName || 'Proof Selected'}</span>
                    </div>
                  ) : (
                    <div className="text-slate-400 text-sm flex flex-col items-center justify-center gap-1">
                      <Upload size={24} className="text-slate-300" />
                      <span>Click to upload bank proof</span>
                      <span className="text-[10px] text-slate-300 uppercase">Image formats only</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={addBankLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all shadow-md flex justify-center items-center gap-2 disabled:opacity-50"
                >
                  {addBankLoading ? <Loader2 className="animate-spin" /> : "Link Bank Account"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransferToBank;
