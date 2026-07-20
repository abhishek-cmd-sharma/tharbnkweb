import React, { useState, useEffect } from 'react';
import { 
  ArrowRight,
  Loader2, CheckCircle, AlertCircle, Lock, Receipt
} from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '../../services/apiService';
import { useTheme } from '../../context/ThemeContext';
import TransactionSuccess from '../../components/TransactionSuccess';

const BillPay = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [serviceId, setServiceId] = useState(null);
  
  const [operators, setOperators] = useState([]);
  const [selectedOperatorId, setSelectedOperatorId] = useState('');
  const [selectedOperator, setSelectedOperator] = useState(null);
  
  const [formData, setFormData] = useState({});
  const [loadingOperators, setLoadingOperators] = useState(false);
  
  // BILL STATE
  const [step, setStep] = useState('FETCH'); // FETCH, PAY, PIN, PROCESSING, SUCCESS, FAILED
  const [fetchingBill, setFetchingBill] = useState(false);
  const [billDetails, setBillDetails] = useState(null);
  const [pin, setPin] = useState(['', '', '', '']);
  const [txnDetails, setTxnDetails] = useState(null);

  useEffect(() => {
    if (step === 'SUCCESS') {
      try {
        const audio = new Audio('/assets/billavenue/BharatConnect_MOGO_270824.mp3'); // Bharat Connect sonic branding
        audio.play().catch(e => console.log('Audio playback prevented or missing:', e));
      } catch(e) {}
    }
  }, [step]);

  // 1. Fetch Categories dynamically
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const result = await apiService.get('/api/service/list');
        if (result.success) {
           const apiData = result.data;
           let allServices = [];
           if (Array.isArray(apiData)) {
              allServices = apiData;
           } else {
              Object.values(apiData).forEach(arr => { allServices = [...allServices, ...arr]; });
           }
           
           const billCategories = allServices.filter(s => 
             s.category === 'Bills' || 
             s.category === 'Utility' || 
             s.name?.toLowerCase().includes('credit card') ||
             s.name?.toLowerCase().includes('electricity')
           );

           
           if (billCategories.length > 0) {
              // Preselect based on route or default
              const currentPath = window.location.pathname.substring(1);
              const matchedCat = billCategories.find(c => {
                const routeWithoutSlash = c.appRoute?.startsWith('/') ? c.appRoute.substring(1) : c.appRoute;
                return routeWithoutSlash === currentPath;
              }) || billCategories[0];
              setSelectedCategory(matchedCat);
              setServiceId(matchedCat._id);
              fetchOperators(matchedCat._id);
           }
        }
      } catch (err) {
        console.error("Failed to load categories", err);
      }
    };
    fetchCategories();
  }, []);

  const fetchOperators = async (sId) => {
    try {
      const data = await apiService.get(`/api/recharge/mobile/bbps/operator-list?serviceId=${sId}`);
      if (data.Data) {
        setOperators(data.Data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingOperators(false);
    }
  };

  const handleOperatorChange = (e) => {
    const opId = e.target.value;
    setSelectedOperatorId(opId);
    const op = operators.find(o => String(o.op_id) === String(opId));
    setSelectedOperator(op || null);
    setFormData({});
    setBillDetails(null);
    setStep('FETCH');
  };

  const handleInputChange = (fieldId, value) => {
    setFormData({ ...formData, [fieldId]: value });
  };

  // 3. Fetch Bill
  const fetchBill = async () => {
    if (!selectedOperator) return toast.error("Please select an operator");
    
    // Construct payload dynamically based on fields
    const payload = {
       operator: selectedOperator.op_id,
       number: formData['number'] || formData[selectedOperator.fields?.[0]?.id] || '',
       // Map ad1, ad2 etc if present
    };
    
    // Fill optional fields dynamically
    selectedOperator.fields?.forEach((f, idx) => {
       if (idx === 0) payload.number = formData[f.id];
       if (idx === 1) payload.ad1 = formData[f.id];
       if (idx === 2) payload.ad2 = formData[f.id];
    });

    if (!payload.number) return toast.error("Please fill required fields");

    setFetchingBill(true);
    try {
      const data = await apiService.post('/api/recharge/mobile/bbps/new-bill-fetch', payload);
      if (data.Data && data.Data.status === 'success') {
         setBillDetails(data.Data.data || data.Data);
         setStep('PAY');
      } else {
         toast.error(data.message || data.Remarks || "Failed to fetch bill. Please check details.");
      }
    } catch (err) {
      toast.error("Network error while fetching bill");
    } finally {
      setFetchingBill(false);
    }
  };

  // 4. Payment Handlers
  const handlePinChange = (element, index) => {
    if (isNaN(element.value)) return;
    const newPin = [...pin];
    newPin[index] = element.value;
    setPin(newPin);
    if (element.nextSibling && element.value) element.nextSibling.focus();
  };

  const payBill = async () => {
    if (pin.join('').length < 4) return toast.error("Please enter 4-digit PIN");
    setStep('PROCESSING');

    try {
      const payload = {
        serviceId: serviceId,
        operatorCode: selectedOperator.op_id,
        operatorName: selectedOperator.operator_name,
        operatorCategory: selectedCategory?.name || 'Bills',
        number: formData['number'] || formData[selectedOperator.fields?.[0]?.id] || '',
        amount: billDetails.amount || billDetails.billnetamount || billDetails.billAmount,
        mPin: pin.join(''),
        billDetails: billDetails,
      };

      selectedOperator.fields?.forEach((f, idx) => {
         if (idx === 0) payload.number = formData[f.id];
         if (idx === 1) payload.ad1 = formData[f.id];
         if (idx === 2) payload.ad2 = formData[f.id];
      });

      const data = await apiService.post('/api/recharge/mobile/bbps/new-bill-payment?type=wallet', payload);

      if (data.Data && data.Data.status) {
         setTxnDetails({
            txnId: data.Data.transactionId,
            amount: billDetails.amount || billDetails.billnetamount || billDetails.billAmount,
            message: data.Remarks || "Payment Successful"
         });
         setStep('SUCCESS');
      } else {
         setTxnDetails({ message: data.message || "Payment Failed" });
         setStep('FAILED');
      }
    } catch (err) {
      setTxnDetails({ message: err.message || "Network Error" });
      setStep('FAILED');
    }
  };

  // --- RENDER STEPS ---
  if (step === 'PIN') {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 font-sans ${isDark ? 'bg-[#0f172a] text-white' : 'bg-slate-50 text-slate-900'}`}>
        <div className={`w-full max-w-sm rounded-2xl shadow-xl p-8 text-center border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'}`}>
           <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isDark ? 'bg-blue-50 text-blue-600' : 'bg-blue-100 text-blue-700'}`}><Lock size={32} /></div>
           <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Enter M-PIN</h3>
           <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Authorize {selectedCategory?.name?.replace(/\\n/g, ' ') || 'Bill'} Payment of ₹{billDetails?.amount || billDetails?.billnetamount || billDetails?.billAmount}</p>
           <div className="flex justify-center gap-3 mb-8">
              {pin.map((digit, index) => (
                <input
                  key={index} type="password" maxLength="1" value={digit}
                  onChange={(e) => handlePinChange(e.target, index)}
                  className={`w-12 h-12 border-2 rounded-2xl text-center text-xl font-bold focus:ring-2 outline-none transition-all ${isDark ? 'border-white/10 bg-transparent focus:border-blue-500 focus:ring-blue-100' : 'border-slate-300 bg-transparent focus:border-blue-600 focus:ring-blue-600/50'}`}
                />
              ))}
           </div>
           <button onClick={payBill} disabled={pin.join('').length < 4} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] border-0 disabled:bg-gray-300 text-white font-bold py-3 rounded-3xl transition">
             PAY ₹{billDetails?.amount || billDetails?.billnetamount || billDetails?.billAmount}
           </button>
           <button onClick={() => setStep('PAY')} className={`w-full mt-3 font-bold text-sm hover:underline ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Cancel</button>
        </div>
      </div>
    );
  }

  if (step === 'PROCESSING') {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center font-sans ${isDark ? 'bg-[#0f172a] text-white' : 'bg-slate-50 text-slate-900'}`}>
         <Loader2 size={48} className="text-blue-600 animate-spin mb-4" />
         <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Processing Payment...</h3>
      </div>
    );
  }

  if (step === 'SUCCESS' || step === 'FAILED') {
    const isSuccess = step === 'SUCCESS';
    
    if (isSuccess) {
      return (
         <TransactionSuccess 
           status="success"
           title="BILL PAY RECEIPT"
           amount={txnDetails?.amount}
           transactionId={txnDetails?.txnId?.startsWith('CC01') ? txnDetails.txnId : 'CC01' + txnDetails?.txnId}
           date={new Date().toLocaleString()}
           details={{
             'Biller Name': selectedOperator?.operator_name || 'N/A',
             'Customer Name': billDetails?.userName || billDetails?.customerName || 'N/A',
             'Bill Date': billDetails?.billdate || billDetails?.billDate || 'N/A',
             'Payment Channel': 'Agent'
           }}
           onRepeat={() => { setStep('FETCH'); setPin(['','','','']); setBillDetails(null); }}
         />
      );
    } else {
      return (
         <TransactionSuccess 
           status="failed"
           title="Bill Payment Failed"
           amount={txnDetails?.amount}
           transactionId={txnDetails?.txnId || 'N/A'}
           date={new Date().toLocaleString()}
           details={{
             'Biller Name': selectedOperator?.operator_name || 'N/A',
             'Message': txnDetails?.message || 'Transaction Failed'
           }}
           onRepeat={() => { setStep('FETCH'); setPin(['','','','']); setBillDetails(null); }}
         />
      );
    }
  }

  return (
    <div className={`min-h-screen pb-12 pt-8 font-sans ${isDark ? 'bg-[#0f172a] text-white' : 'bg-slate-50 text-slate-900'}`}>
            <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Main Form Area */}
          <div className="space-y-6">
            <div className={`rounded-3xl shadow-lg backdrop-blur-xl border p-8 ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'}`}>
               
               {/* HEADER INSIDE TAB/CARD */}
               <div className={`flex justify-between items-center mb-8 pb-6 border-b ${isDark ? 'border-white/10' : 'border-slate-100'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl ${isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                       <Receipt size={28} />
                    </div>
                    <div>
                       <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Bill Payments</h1>
                       <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Pay all your utility bills securely</p>
                    </div>
                  </div>
                  <img src={isDark ? "/assets/billavenue/Bharat_Connect_Reverse_Logo_PNG.png" : "/assets/billavenue/Bharat_Connect_Primary_Logo_PNG.png"} alt="Bharat Connect" className="h-[35px] object-contain" />
               </div>

               <div className="mb-6 flex justify-between items-center">
                 <h2 className={`text-xl font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Pay {selectedCategory?.name?.replace(/\\n/g, ' ') || 'Bill'}
                 </h2>
                 <img src={isDark ? "/assets/billavenue/B_mnemonic_Reverse_PNG.png" : "/assets/billavenue/B_mnemonic_PNG.png"} alt="B Mnemonic" className="h-[35px] object-contain" />
               </div>

               {loadingOperators ? (
                  <div className="py-10 flex flex-col items-center justify-center text-blue-600">
                     <Loader2 className="animate-spin mb-2" size={32} />
                     <p className="text-gray-400 font-medium text-sm">Loading Providers...</p>
                  </div>
               ) : (
                  <div className="space-y-6">
                     <div>
                        <label className={`block text-sm font-bold mb-2 uppercase ${isDark ? 'text-gray-200' : 'text-slate-600'}`}>Select Board / Operator</label>
                        <select 
                          value={selectedOperatorId} 
                          onChange={handleOperatorChange}
                          className={`w-full p-3 border rounded-2xl outline-none font-medium focus:ring-1 transition-all ${isDark ? 'border-white/10 bg-black/20 focus:border-blue-500 focus:ring-blue-500/50 text-white' : 'border-slate-300 bg-transparent focus:border-blue-600 focus:ring-blue-600/50 text-slate-900'}`}
                        >
                           <option value="">-- Choose Operator --</option>
                           {operators.map(op => (
                             <option key={op.op_id} value={op.op_id}>{op.operator_name}</option>
                           ))}
                        </select>
                     </div>

                     {selectedOperator && selectedOperator.fields?.map((field, idx) => (
                       <div key={idx}>
                          <label className={`block text-sm font-bold mb-2 uppercase ${isDark ? 'text-gray-200' : 'text-slate-600'}`}>{field.name}</label>
                          <input 
                            type={field.isnumeric ? "number" : "text"} 
                            placeholder={`Enter ${field.name}`}
                            value={formData[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                            className={`w-full p-3 border rounded-2xl outline-none focus:ring-1 transition-all font-bold ${isDark ? 'border-white/10 bg-transparent focus:border-blue-500 focus:ring-blue-500/50 text-white' : 'border-slate-300 bg-transparent focus:border-blue-600 focus:ring-blue-600/50 text-slate-900'}`}
                          />
                       </div>
                     ))}

                     {selectedOperator && step === 'FETCH' && (
                        <div className="mt-8 pt-6 border-t border-white/5 flex justify-end">
                           <button 
                             onClick={fetchBill} 
                             disabled={fetchingBill}
                             className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] border-0 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] transition"
                           >
                              {fetchingBill ? <Loader2 className="animate-spin" size={18} /> : "Fetch Bill"} <ArrowRight size={18} />
                           </button>
                        </div>
                     )}
                  </div>
               )}
            </div>

            {/* Bill Details Box */}
            {step === 'PAY' && billDetails && (
               <div className={`rounded-3xl shadow-lg backdrop-blur-xl border p-8 relative overflow-hidden ${isDark ? 'bg-white/5 border-blue-200/20' : 'bg-white border-blue-200'}`}>
                  <div className="absolute top-0 right-0 p-2">
                     <img src="/assets/billavenue/Bharat_Connect_Primary_Logo_PNG.png" alt="Bharat Connect" className="h-[35px] object-contain bg-white rounded p-1" />
                  </div>
                  <h3 className={`text-lg font-bold mb-4 border-b pb-2 mt-4 ${isDark ? 'text-white border-white/10' : 'text-slate-900 border-slate-200'}`}>Bill Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-6">
                     <div><span className={`block ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Customer Name</span><span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{billDetails.userName || 'N/A'}</span></div>
                     <div><span className={`block ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Bill Date</span><span className={`font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{billDetails.billdate || 'N/A'}</span></div>
                     <div><span className={`block ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Due Date</span><span className="font-bold text-red-600">{billDetails.dueDate || 'N/A'}</span></div>
                     <div><span className={`block ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Amount Payable</span><span className="font-bold text-2xl text-blue-600">₹{billDetails.amount || billDetails.billnetamount || billDetails.billAmount}</span></div>
                  </div>
                  <button 
                    onClick={() => setStep('PIN')}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] border-0 text-white font-bold py-3.5 rounded-3xl hover:bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] transition shadow-[0_0_30px_rgba(0,0,0,0.4)] backdrop-blur-xl shadow-blue-200"
                  >
                    PROCEED TO PAY ₹{billDetails.amount || billDetails.billnetamount || billDetails.billAmount}
                  </button>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillPay;