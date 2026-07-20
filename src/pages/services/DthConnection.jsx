import React, { useState, useEffect } from 'react';
import { 
  Tv, CheckCircle, 
  Loader2,
  AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '../../services/apiService';
import { useTheme } from '../../context/ThemeContext';
import TransactionSuccess from '../../components/TransactionSuccess';

const DthConnectionPage = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  // --- STATE MANAGEMENT ---
  const [activeTab, setActiveTab] = useState('RECHARGE'); // 'CONNECTION' or 'RECHARGE'
  
  // DTH Recharge State
  const [step, setStep] = useState('INPUT'); // INPUT, PIN, PROCESSING, SUCCESS, FAILED
  const [customerID, setCustomerID] = useState('');
  const [amount, setAmount] = useState('');
  const [operatorCode, setOperatorCode] = useState('');
  const [pin, setPin] = useState(['', '', '', '']);
  const [txnDetails, setTxnDetails] = useState(null);

  // Data State
  const [operators, setOperators] = useState([]);
  const [plans, setPlans] = useState([]);
  const [customerInfo, setCustomerInfo] = useState(null);
  const [verifying, setVerifying] = useState(false);
  const [loadingPlans, setLoadingPlans] = useState(false);

  // Filters for plans
  const [selectedLanguage, setSelectedLanguage] = useState('');

  // --- MOCK DATA FOR NEW CONNECTION ---
  const products = [
    {
      id: 1, name: "Airtel HD Box", price: 1299, tag: "BEST SELLER",
      features: ["Free Standard Installation", "Free Delivery", "1 Month Pack"],
      image: "https://assets.airtel.in/static-assets/dth/images/box-images/hd-box-new.png",
      description: "High Definition visuals with Dolby Digital Sound."
    },
    {
      id: 2, name: "Airtel Xstream Box", price: 2499, tag: "SMART BOX",
      features: ["Android TV", "Built-in Chromecast", "Voice Search Remote"],
      image: "https://assets.airtel.in/static-assets/dth/images/box-images/xstream-box-new.png",
      description: "Turn your TV into a Smart TV with Android features."
    }
  ];

  // --- FETCH DTH OPERATORS ---
  useEffect(() => {
    const fetchOperators = async () => {
      try {
        const data = await apiService.get('/api/recharge/mobile/dth_operator_list');
        if (data.success || data.Data) {
          setOperators(data.Data || []);
        }
      } catch (err) {
        console.error("Failed to fetch DTH operators", err);
      }
    };
    fetchOperators();
  }, []);

  // --- VERIFY CUSTOMER INFO ---
  const verifyCustomer = async () => {
    if (!customerID) return toast.error("Please enter Subscriber ID");
    if (!operatorCode) return toast.error("Please select an operator");

    setVerifying(true);
    try {
      const data = await apiService.get(`/api/recharge/mobile/fetch_dth_operator?dthNumber=${customerID}&operator=${operatorCode}`);
      if (data.Data && data.Data.DthName) {
        setCustomerInfo(data.Data);
        toast.success("Customer Verified!");
        if (data.Data.DthName.toUpperCase() === 'SUN DIRECT') {
           fetchPlans(data.Data.DthOpCode);
        }
      } else {
        toast.error("Customer not found or invalid details.");
        setCustomerInfo(null);
      }
    } catch (err) {
      toast.error("Failed to verify customer.");
      setCustomerInfo(null);
    } finally {
      setVerifying(false);
    }
  };

  // --- FETCH PLANS ---
  const fetchPlans = async (opCode) => {
    setLoadingPlans(true);
    try {
      const data = await apiService.get('/api/recharge/mobile/fetch_dth_plans');
      if (data.Data && data.Data.plans) {
         setPlans(data.Data.plans);
      }
    } catch (err) {
      console.error("Failed to fetch DTH plans");
    } finally {
      setLoadingPlans(false);
    }
  };

  const getLanguages = () => [...new Set(plans.filter(p => p.language).map(p => p.language.trim()))];
  const getFilteredPlans = () => plans.filter(p => (!selectedLanguage || p.language === selectedLanguage));

  // --- HANDLERS ---
  const handleProceed = () => {
    if(!customerID || !operatorCode) return toast.error("Please enter ID and select Operator");
    if(!amount || isNaN(amount) || parseFloat(amount) <= 0) return toast.error("Please enter a valid amount");
    setStep('PIN');
  };

  const handlePinChange = (element, index) => {
    if (isNaN(element.value)) return;
    const newPin = [...pin];
    newPin[index] = element.value;
    setPin(newPin);
    if (element.nextSibling && element.value) element.nextSibling.focus();
  };

  const handleRecharge = async () => {
    if (pin.join('').length < 4) return toast.error("Please enter 4-digit PIN");
    setStep('PROCESSING');
    
    try {
      const payload = {
        dthNumber: customerID,
        customerId: customerID,
        amount: amount,
        operatorCode: operatorCode,
        operatorUid: operatorCode,
        mpin: pin.join('')
      };

      const data = await apiService.post('/api/recharge/dth/recharge', payload);
      
      setTxnDetails({
         txnId: data.transactionId || data.reference || data.data?.transactionId || data.data?.reference || 'N/A',
         amount: amount,
         subscriberId: customerID,
         date: new Date().toLocaleString(),
         message: data.message || "Processed"
      });

      if (data.success || data.status === 'SUCCESS' || data.status === 'PENDING') {
         setStep('SUCCESS');
      } else {
         setStep('FAILED');
      }
    } catch (err) {
      console.error(err);
      setTxnDetails({ message: "Network error occurred" });
      setStep('FAILED');
    }
  };

  // --- RENDER RECHARGE FLOW ---
  if (step === 'PIN') {
    return (
      <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-4 font-sans">
        <div className="bg-black/20/5 w-full max-w-sm rounded-2xl shadow-xl p-8 text-center">
           <h3 className="text-xl font-bold text-white mb-1">Enter M-PIN</h3>
           <p className="text-sm text-gray-400 mb-6">Authorize DTH Recharge for ₹{amount}</p>
           <div className="flex justify-center gap-3 mb-8">
              {pin.map((digit, index) => (
                <input
                  key={index} type="password" maxLength="1" value={digit}
                  onChange={(e) => handlePinChange(e.target, index)}
                  className="w-12 h-12 border-2 border-white/10 rounded-2xl text-center text-xl font-bold focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                />
              ))}
           </div>
           <button onClick={handleRecharge} disabled={pin.join('').length < 4} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] border-0 disabled:bg-gray-300 text-white font-bold py-3 rounded-3xl transition">
             PAY ₹{amount}
           </button>
           <button onClick={() => setStep('INPUT')} className="w-full mt-3 text-gray-400 font-bold text-sm hover:underline">Cancel</button>
        </div>
      </div>
    );
  }

  if (step === 'PROCESSING') {
    return (
      <div className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-center font-sans">
         <Loader2 size={48} className="text-blue-600 animate-spin mb-4" />
         <h3 className="text-lg font-bold text-white">Processing Recharge...</h3>
         <p className="text-sm text-gray-400 mt-2">Communicating with Operator</p>
      </div>
    );
  }

  if (step === 'SUCCESS' || step === 'FAILED') {
    const isSuccess = step === 'SUCCESS';
    return (
      <TransactionSuccess 
        status={isSuccess ? "success" : "failed"}
        title={isSuccess ? "Recharge Successful!" : "Recharge Failed"}
        amount={txnDetails?.amount}
        transactionId={txnDetails?.txnId || 'N/A'}
        date={txnDetails?.date || new Date().toLocaleString()}
        details={{
          'Subscriber': txnDetails?.subscriberId || 'N/A',
          ...(isSuccess ? {} : { 'Message': txnDetails?.message || 'Transaction Failed' })
        }}
        onRepeat={() => { setStep('INPUT'); setAmount(''); setCustomerID(''); setPin(['','','','']); setCustomerInfo(null); }}
      />
    );
  }

  return (
    <div className={`min-h-screen pb-12 pt-8 font-sans ${isDark ? 'bg-[#0f172a] text-white' : 'bg-slate-50 text-slate-900'}`}>
      
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* HEADER & TABS */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
           <div className="flex items-center gap-2">
              <Tv className={isDark ? "text-white" : "text-blue-600"} size={24} />
              <h1 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>DTH Services</h1>
           </div>
           <div className={`flex p-1 rounded-2xl border shadow-sm backdrop-blur-xl ${isDark ? 'bg-black/20 border-white/10' : 'bg-white border-slate-200'}`}>
              <button onClick={() => setActiveTab('RECHARGE')} className={`px-6 py-2 text-sm font-bold rounded-xl transition-all ${activeTab === 'RECHARGE' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-0 text-white shadow-md' : (isDark ? 'text-gray-400 hover:bg-black/20' : 'text-slate-500 hover:bg-slate-100')}`}>Recharge DTH</button>
              <button onClick={() => setActiveTab('CONNECTION')} className={`px-6 py-2 text-sm font-bold rounded-xl transition-all ${activeTab === 'CONNECTION' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-0 text-white shadow-md' : (isDark ? 'text-gray-400 hover:bg-black/20' : 'text-slate-500 hover:bg-slate-100')}`}>New Connection</button>
           </div>
        </div>

        {activeTab === 'RECHARGE' ? (
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {/* Recharge Form */}
             <div className={`rounded-3xl shadow-lg backdrop-blur-xl border p-8 ${isDark ? 'bg-black/20 border-white/10' : 'bg-white border-slate-200'}`}>
                <h2 className={`text-lg font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>Quick Recharge</h2>
                <div className="space-y-5">
                   <div className="space-y-1">
                      <label className={`text-xs font-bold uppercase ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Operator</label>
                      <select 
                        value={operatorCode} onChange={(e) => setOperatorCode(e.target.value)}
                        className={`w-full px-4 py-3 border rounded-2xl outline-none text-sm font-medium focus:ring-1 transition-all ${isDark ? 'bg-black/20 border-white/10 focus:border-blue-500 focus:ring-blue-500/50' : 'bg-transparent border-slate-300 focus:border-blue-600 focus:ring-blue-600/50'}`}
                      >
                         <option value="">Select Operator</option>
                         {operators.map(op => <option key={op.OperatorCode} value={op.OperatorCode}>{op.OperatorName}</option>)}
                      </select>
                   </div>

                   <div className="space-y-1">
                      <label className={`text-xs font-bold uppercase ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Subscriber ID</label>
                      <div className="flex gap-2">
                         <input 
                           type="text" value={customerID} onChange={(e) => setCustomerID(e.target.value)}
                           placeholder="Enter Subscriber ID" 
                           className={`w-full px-4 py-3 border rounded-2xl outline-none font-bold text-sm focus:ring-1 transition-all ${isDark ? 'bg-transparent border-white/10 focus:border-blue-500 focus:ring-blue-500/50' : 'bg-transparent border-slate-300 focus:border-blue-600 focus:ring-blue-600/50'}`} 
                         />
                         <button onClick={verifyCustomer} disabled={verifying} className={`px-4 rounded-2xl font-bold text-sm transition border ${isDark ? 'bg-black/20 hover:bg-black/40 text-gray-200 border-white/10' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'}`}>
                           {verifying ? <Loader2 size={18} className="animate-spin" /> : "Verify"}
                         </button>
                      </div>
                   </div>

                   {/* Customer Info Box */}
                   {customerInfo && (
                     <div className={`p-4 rounded-2xl border flex items-start gap-3 ${isDark ? 'bg-emerald-900/20 border-emerald-500/30' : 'bg-green-50 border-green-200'}`}>
                        <CheckCircle className={isDark ? "text-emerald-400 shrink-0 mt-0.5" : "text-green-600 shrink-0 mt-0.5"} size={18} />
                        <div>
                          <p className={`text-sm font-bold ${isDark ? 'text-emerald-400' : 'text-green-800'}`}>{customerInfo.userName || 'Verified Customer'}</p>
                          <p className={`text-xs mt-1 ${isDark ? 'text-emerald-500/70' : 'text-green-700'}`}>DTH: {customerInfo.DthName}</p>
                          {customerInfo.balance && <p className={`text-xs ${isDark ? 'text-emerald-500/70' : 'text-green-700'}`}>Balance: ₹{customerInfo.balance}</p>}
                        </div>
                     </div>
                   )}

                   <div className="space-y-1">
                      <label className={`text-xs font-bold uppercase ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Amount</label>
                      <div className="relative">
                         <span className={`absolute left-4 top-1/2 -translate-y-1/2 font-bold ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>₹</span>
                         <input 
                           type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
                           placeholder="Amount" 
                           className={`w-full px-4 py-3 pl-10 border rounded-2xl outline-none font-bold text-lg focus:ring-1 transition-all ${isDark ? 'bg-transparent border-white/10 focus:border-blue-500 focus:ring-blue-500/50' : 'bg-transparent border-slate-300 focus:border-blue-600 focus:ring-blue-600/50'}`} 
                         />
                      </div>
                   </div>
                   <button onClick={handleProceed} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] border-0 text-white font-bold py-3.5 rounded-3xl hover:bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] transition mt-2 shadow-[0_0_30px_rgba(0,0,0,0.4)] backdrop-blur-xl shadow-blue-200">
                      PROCEED TO RECHARGE
                   </button>
                </div>
             </div>

             {/* Plans Section */}
             <div className={`rounded-3xl shadow-lg backdrop-blur-xl border p-8 flex flex-col h-[600px] ${isDark ? 'bg-black/20 border-white/10' : 'bg-white border-slate-200'}`}>
                <div className="flex justify-between items-center mb-6">
                   <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Browse Plans</h2>
                   <button onClick={() => setSelectedLanguage('')} className="text-sm font-bold text-blue-500 hover:text-blue-400">Load All</button>
                </div>
                
                {/* Language Filters */}
                {plans.length > 0 && (
                  <div className={`flex gap-4 overflow-x-auto pb-4 mb-4 scrollbar-thin ${isDark ? 'scrollbar-thumb-white/10 scrollbar-track-transparent' : 'scrollbar-thumb-slate-300 scrollbar-track-slate-100'}`}>
                    {getLanguages().map(lang => (
                      <button 
                        key={lang} onClick={() => setSelectedLanguage(lang === selectedLanguage ? '' : lang)}
                        className={`shrink-0 px-4 py-1.5 text-xs font-bold rounded-full transition border ${selectedLanguage === lang ? 'bg-blue-600 text-white border-blue-600' : (isDark ? 'bg-black/20 text-gray-400 border-white/10 hover:bg-black/40' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100')}`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                )}
                
                <div className={`flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-thin ${isDark ? 'scrollbar-thumb-white/10 scrollbar-track-transparent' : 'scrollbar-thumb-slate-300 scrollbar-track-slate-100'}`}>
                   {loadingPlans ? (
                     <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-3">
                        <Loader2 className="animate-spin text-blue-500" size={32} />
                        <p className="text-sm font-bold">Fetching latest plans...</p>
                     </div>
                   ) : getFilteredPlans().length > 0 ? (
                      getFilteredPlans().map((plan, idx) => (
                        <div key={idx} onClick={() => setAmount(plan.amount)} className={`p-4 rounded-2xl border cursor-pointer transition flex justify-between items-center ${isDark ? 'bg-black/20 border-white/5 hover:border-blue-500/50 hover:bg-black/40' : 'bg-slate-50 border-slate-200 hover:border-blue-500 hover:bg-white shadow-sm'}`}>
                           <div>
                              <h4 className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{plan.name || plan.planName}</h4>
                              <div className={`flex items-center gap-4 mt-2 text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                                <span>Validity: {plan.validity}</span>
                                {plan.language && <span>Language: {plan.language}</span>}
                              </div>
                           </div>
                           <div className="text-xl font-bold text-blue-500">₹{plan.amount}</div>
                        </div>
                      ))
                   ) : (
                     <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-3">
                        <Tv size={48} className="opacity-20" />
                        <p className={`text-sm font-bold text-center px-8 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Select an Operator and Verify Subscriber ID to view available plans.</p>
                     </div>
                   )}
                </div>
             </div>
           </div>
        ) : (
           <div className="bg-black/20/5 rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.3)] backdrop-blur-xl border border-white/10 p-8">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {products.map((product) => (
                 <div key={product.id} className="relative bg-black/20/5 border border-white/5 rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.3)] backdrop-blur-xl p-6 flex flex-col hover:shadow-md transition-shadow overflow-hidden group">
                    <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-800 text-[10px] font-bold px-3 py-1 rounded-full">{product.tag}</div>
                    <div className="h-40 flex items-center justify-center mb-4">
                       <img src={product.image} alt={product.name} className="h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform" />
                    </div>
                    <h3 className="text-white font-bold text-lg">{product.name}</h3>
                    <p className="text-blue-600 font-bold text-xl mb-3">₹{product.price}</p>
                    <ul className="space-y-1 mb-6 flex-1">
                       {product.features.map((feat, idx) => (
                         <li key={idx} className="text-xs font-medium text-gray-400 flex items-center gap-2">
                            <CheckCircle size={12} className="text-green-500" /> {feat}
                         </li>
                       ))}
                    </ul>
                    <button className="w-full bg-blue-50 text-blue-700 text-sm font-bold py-2.5 rounded-2xl hover:bg-blue-100 transition">
                       BOOK CONNECTION
                    </button>
                 </div>
               ))}
             </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default DthConnectionPage;