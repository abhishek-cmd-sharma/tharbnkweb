/* eslint-disable */
import React, { useState, useEffect } from 'react';
import { 
  Smartphone, Radio, IndianRupee, 
  CheckCircle,
  ArrowLeft, Lock, Loader2, Share2, Home, AlertCircle, Sun, Moon
} from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '../../services/apiService';
import TransactionSuccess from '../../components/TransactionSuccess';
import MpinVerification from '../../components/MpinVerification';
import { useTheme } from '../../context/ThemeContext';

const MobileRechargePage = () => {
  // --- STATE MANAGEMENT ---
  const { theme } = useTheme();
  const [step, setStep] = useState('INPUT'); // Steps: INPUT, REVIEW, PIN, PROCESSING, SUCCESS, FAILED
  
  const [mobile, setMobile] = useState('');
  const [operatorCode, setOperatorCode] = useState('');
  const [operatorName, setOperatorName] = useState('');
  const [circleCode, setCircleCode] = useState('');
  const [circleName, setCircleName] = useState('');
  const [amount, setAmount] = useState('');
  const [pin, setPin] = useState(['', '', '', '']); // 4 Digit PIN
  const [selectedPlanDetails, setSelectedPlanDetails] = useState(null);
  
  // Data State
  const [operators, setOperators] = useState([]);
  const [circles, setCircles] = useState([]);
  const [plans, setPlans] = useState([]);
  const [planCategories, setPlanCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('');
  
  // Loading State
  const [loadingPlans, setLoadingPlans] = useState(false);
  const [planError, setPlanError] = useState(null);
  const [txnDetails, setTxnDetails] = useState(null);

  // --- FETCH INITIAL DATA (Operators & Circles) ---
  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        const response = await apiService.get('/api/recharge/mobile/get_circle_operators');
        const actualData = response.data?.Data || response.Data || response.data;
        if ((response.success || response.Status) && actualData) {
          setOperators(actualData.operators || []);
          setCircles(actualData.circles || []);
        }
      } catch (err) {
        console.error("Failed to fetch operators", err);
      }
    };
    fetchDropdowns();
  }, []);

  // --- AUTO-DETECT OPERATOR ---
  useEffect(() => {
    if (mobile.length === 10) {
      const detectOperator = async () => {
        try {
          const data = await apiService.get(`/api/recharge/mobile/operator_by_phone?phone=${mobile}`);
          if (data.success && data.data) {
             const opCode = data.data.OpCode || data.data.OperatorCode || data.data.operatorCode;
             const cirCode = data.data.CircleCode || data.data.circleCode;
             
             if(opCode) setOperatorCode(opCode);
             if(cirCode) setCircleCode(cirCode);

             const opNameMatch = operators.find(o => String(o.OpCode) === String(opCode));
             if (opNameMatch) setOperatorName(opNameMatch.OperatorName);
             
             const cirNameMatch = circles.find(c => String(c.CircleCode) === String(cirCode));
             if (cirNameMatch) setCircleName(cirNameMatch.CircleName);
          }
        } catch(err) {
          console.error("Operator auto-detect failed");
        }
      };
      detectOperator();
    }
  }, [mobile, operators, circles]);

  // --- FETCH PLANS ---
  useEffect(() => {
    if (mobile.length === 10) {
      const fetchPlansData = async () => {
        setLoadingPlans(true);
        try {
          const response = await apiService.get(`/api/recharge/mobile/plan_fetch?Operator_Code=${operatorCode}&Circle_Code=${circleCode}&MobileNumber=${mobile}`);
          const actualData = response.data?.Data || response.Data || response.data;
          
          if ((response.success || response.Status) && actualData) {
            // Group plans by category
            const grouped = {};
            const flatPlans = Array.isArray(actualData) ? actualData : [];
            flatPlans.forEach(plan => {
               const cat = plan.PlanName || plan.Category || 'Other';
               if(!grouped[cat]) grouped[cat] = [];
               grouped[cat].push(plan);
            });
            const cats = Object.keys(grouped);
            setPlanCategories(cats);
            if(cats.length > 0) setActiveCategory(cats[0]);
            setPlans(grouped);
            setPlanError(null);
            setTimeout(() => {
               document.getElementById('plans-section')?.scrollIntoView({ behavior: 'smooth' });
            }, 300);
          } else {
             setPlans({});
             setPlanCategories([]);
             setPlanError(response.message || response.data?.Remarks || response.Remarks || "No plans found for this number.");
          }
        } catch (err) {
          console.error("Failed to fetch plans", err);
          setPlanError(err.message || "Failed to fetch plans");
          setPlans({});
          setPlanCategories([]);
        } finally {
          setLoadingPlans(false);
        }
      };
      fetchPlansData();
    } else {
      setPlans({});
      setPlanCategories([]);
    }
  }, [mobile, operatorCode, circleCode]);

  // --- AUTO-MATCH PLAN BY AMOUNT ---
  useEffect(() => {
    if (amount && Object.keys(plans).length > 0) {
      let foundPlan = null;
      for (const cat of Object.keys(plans)) {
        const match = plans[cat].find(p => String(p.rs || p.Amount) === String(amount));
        if (match) {
          foundPlan = match;
          break;
        }
      }
      
      if (foundPlan) {
        // If we found a matching plan, select it automatically
        setSelectedPlanDetails(foundPlan);
      } else {
        // If they changed the amount to something else, clear the selected plan
        if (selectedPlanDetails && String(selectedPlanDetails.rs || selectedPlanDetails.Amount) !== String(amount)) {
          setSelectedPlanDetails(null);
        }
      }
    } else if (!amount) {
      setSelectedPlanDetails(null);
    }
  }, [amount, plans]);

  // --- HANDLERS ---
  const handleProceed = (selectedAmount) => {
    if(!mobile || mobile.length !== 10) return toast.error("Please enter valid 10-digit mobile number");
    
    const finalAmount = selectedAmount || amount;
    if(!finalAmount || isNaN(finalAmount) || parseFloat(finalAmount) <= 0) return toast.error("Please enter a valid amount");
    
    setAmount(finalAmount);
    setStep('REVIEW');
  };

  const handlePinChange = (element, index) => {
    if (isNaN(element.value)) return;
    const newPin = [...pin];
    newPin[index] = element.value;
    setPin(newPin);
    if (element.nextSibling && element.value) {
      element.nextSibling.focus();
    }
  };

  // 3. Submit Transaction (Real API Call)
  const handleRecharge = async (verifiedMpin) => {
    setStep('PROCESSING');
    
    try {
      const data = await apiService.get(`/api/recharge/mobile/recharge_request?number=${mobile}&amount=${amount}&mPin=${verifiedMpin}&operator=${operatorCode}&circle=${circleCode}&isPrepaid=1&operatorName=${operatorName}&type=wallet`);
      
      const actualData = data.data?.Data || data.Data || data.data || data;
      
      setTxnDetails({
         txnId: actualData?.transactionId || actualData?.order_id || data.transactionId || data.reference || 'N/A',
         amount: amount,
         mobile: mobile,
         date: new Date().toLocaleString(),
         message: data.message || "Processed"
      });

      const isSuccess = data.Status === true || data.ResponseStatus === 1 || data.success === true || (data.Data && ['SUCCESS', 'Success', 'success', 'PENDING', 'Pending', 'pending'].includes(data.Data.status));
      if (isSuccess) {
         setStep('SUCCESS');
      } else {
         setStep('FAILED');
      }
    } catch (err) {
      console.error(err);
      setTxnDetails({
         message: err.message || "Network error occurred"
      });
      setStep('FAILED');
    }
  };



  const isDark = theme === 'dark';

  if (step === 'REVIEW') {
    return (
      <div className={`min-h-screen ${isDark ? 'bg-[#0f172a] text-white' : 'bg-gray-50 text-gray-900'} flex items-center justify-center p-4 font-sans`}>
        <div className={`${isDark ? 'bg-white/5 shadow-[0_0_30px_rgba(0,0,0,0.4)]' : 'bg-white shadow-xl'} w-full max-w-md rounded-3xl backdrop-blur-xl overflow-hidden`}>
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex items-center gap-3 text-white">
            <ArrowLeft className="cursor-pointer" onClick={() => setStep('INPUT')} />
            <h3 className="font-bold text-lg">Review Order</h3>
          </div>
          
          <div className="p-6 space-y-6">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <Smartphone size={24} />
                </div>
                <div>
                   <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Mobile Number</p>
                   <p className={`text-xl font-bold tracking-wider ${isDark ? 'text-white' : 'text-gray-900'}`}>+91 {mobile}</p>
                </div>
             </div>

             <div className={`flex justify-between items-center ${isDark ? 'bg-black/20 border-white/10' : 'bg-gray-100 border-gray-200'} p-4 rounded-3xl border`}>
                 <div>
                   <p className={`text-xs uppercase font-bold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Operator</p>
                   <p className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{operatorName || 'Auto-Detected'}</p>
                 </div>
                 <div className="text-right">
                   <p className={`text-xs uppercase font-bold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Circle</p>
                   <p className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{circleName || 'Auto-Detected'}</p>
                 </div>
             </div>

             <div className={`border-t border-dashed ${isDark ? 'border-white/10' : 'border-gray-200'} pt-4`}>
                <div className="flex justify-between items-center mb-2">
                   <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>Recharge Amount</span>
                   <span className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>₹{amount}</span>
                </div>
                
                {selectedPlanDetails && (
                  <div className={`mt-3 p-3 rounded-xl border ${isDark ? 'bg-blue-900/20 border-blue-500/30' : 'bg-blue-50 border-blue-200'}`}>
                    <div className={`text-xs font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                       Validity: {selectedPlanDetails.validity || selectedPlanDetails.Validity || 'NA'}
                    </div>
                    <p className={`text-[10px] leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                       {selectedPlanDetails.desc || selectedPlanDetails.Description || 'Recharge Plan'}
                    </p>
                  </div>
                )}
                
                <div className="mt-3">
                  <p className="text-xs text-green-600 font-bold bg-green-50 inline-block px-2 py-1 rounded">
                     Instant Cashback Available
                  </p>
                </div>
             </div>

             <button 
               onClick={() => setStep('PIN')}
               className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white font-bold py-3.5 rounded-3xl shadow-[0_0_30px_rgba(0,0,0,0.4)] backdrop-blur-xl shadow-blue-200 hover:bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] transition"
             >
               PROCEED TO PAY
             </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'PIN') {
    return (
      <MpinVerification 
        isDark={isDark}
        onSuccess={(verifiedMpin) => {
           setPin(verifiedMpin.split(''));
           handleRecharge(verifiedMpin);
        }}
        onCancel={() => setStep('REVIEW')}
      />
    );
  }

  if (step === 'PROCESSING') {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center font-sans ${isDark ? 'bg-[#0f172a] text-white' : 'bg-gray-50 text-gray-900'}`}>
         <Loader2 size={48} className="text-blue-600 animate-spin mb-4" />
         <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Processing Recharge...</h3>
         <p className={`text-sm mt-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Communicating with {operatorName || 'Operator'}</p>
         <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Please do not press back or refresh.</p>
      </div>
    );
  }

  if (step === 'SUCCESS') {
    return (
      <TransactionSuccess 
        status="success"
        title="Recharge Request Accepted"
        amount={amount}
        transactionId={txnDetails?.txnId}
        date={txnDetails?.date}
        details={{
          'Payment Type': 'Mobile Recharge',
          'Mobile Number': mobile,
          'Operator': operatorName || operatorCode
        }}
        onRepeat={() => {
          setStep('INPUT'); 
          setMobile(''); 
          setAmount(''); 
          setPin(['','','','']);
        }}
      />
    );
  }

  if (step === 'FAILED') {
    return (
      <TransactionSuccess 
        status="failed"
        title="Recharge Failed"
        amount={amount}
        transactionId={txnDetails?.txnId || 'N/A'}
        date={txnDetails?.date}
        details={{
          'Payment Type': 'Mobile Recharge',
          'Mobile Number': mobile,
          'Message': txnDetails?.message || 'Transaction Failed'
        }}
        onRepeat={() => {
          setStep('INPUT'); 
          setPin(['','','','']);
        }}
      />
    );
  }

  // DEFAULT: INPUT SCREEN
  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#0f172a] text-white' : 'bg-gray-50 text-gray-900'} pb-12 pt-8 font-sans`}>
      
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 relative">

        {/* --- RECHARGE FORM --- */}
        <div className={`${isDark ? 'bg-white/5 border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.3)]' : 'bg-white border-gray-200 shadow-lg'} rounded-3xl backdrop-blur-xl border p-8 relative mb-12`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            
            {/* Mobile Number */}
            <div className="md:col-span-1 space-y-1 relative">
              <label className={`text-xs font-bold uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Mobile Number</label>
              <div className="relative">
                <Smartphone className="absolute left-3 top-3 text-blue-600" size={18} />
                <input 
                  type="tel" 
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 10 digit number" 
                  className={`w-full pl-10 pr-4 py-2.5 rounded-2xl focus:ring-2 ring-blue-500 outline-none text-sm font-bold tracking-wide border ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
                />
              </div>
            </div>

            <div className="md:col-span-1 space-y-1">
              <label className={`text-xs font-bold uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Amount</label>
              <div className="relative flex items-center">
                 <IndianRupee className="absolute left-3 text-gray-400" size={18} />
                 <input 
                   type="number" 
                   value={amount} 
                   onChange={(e) => setAmount(e.target.value)}
                   placeholder="Amount"
                   className={`w-full pl-10 pr-4 py-2.5 rounded-2xl font-bold outline-none focus:ring-2 ring-blue-500 border ${isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-gray-50 border-gray-200 text-gray-900'}`}
                 />
              </div>
              
              {/* Hidden operator/circle info just for user awareness if it detects it */}
              {mobile.length === 10 && operatorName && (
                <p className={`text-[10px] mt-2 font-semibold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  Auto-detected: {operatorName} - {circleName}
                </p>
              )}
            </div>
            
            {/* Selected Plan Info Card */}
            {selectedPlanDetails && (
              <div className={`md:col-span-2 mt-2 p-4 rounded-xl border ${isDark ? 'bg-blue-900/20 border-blue-500/30' : 'bg-blue-50 border-blue-200'}`}>
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-xs font-bold uppercase ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>Selected Plan</span>
                  <button 
                    onClick={() => { setSelectedPlanDetails(null); setAmount(''); }}
                    className={`text-xs font-bold hover:underline ${isDark ? 'text-red-400' : 'text-red-500'}`}
                  >
                    Clear
                  </button>
                </div>
                <div className={`text-sm font-semibold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                   Amount: ₹{selectedPlanDetails.rs || selectedPlanDetails.Amount} | Validity: {selectedPlanDetails.validity || selectedPlanDetails.Validity || 'NA'}
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                   {selectedPlanDetails.desc || selectedPlanDetails.Description || 'Recharge Plan'}
                </p>
              </div>
            )}
          </div>

          <div className="absolute -bottom-5 left-0 right-0 flex justify-center">
            <button 
              onClick={() => handleProceed(amount)}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:from-blue-500 hover:to-indigo-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] text-white text-sm font-bold py-2.5 px-12 rounded-full shadow-[0_0_30px_rgba(0,0,0,0.4)] backdrop-blur-xl shadow-blue-200 uppercase tracking-wider transition-transform active:scale-95"
            >
              PROCEED TO RECHARGE
            </button>
          </div>
        </div>

        {/* --- PLANS SECTION --- */}
        {mobile.length === 10 && !selectedPlanDetails && (
          <div id="plans-section" className={`${isDark ? 'bg-white/5 border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.3)]' : 'bg-white border-gray-200 shadow-lg'} rounded-3xl backdrop-blur-xl border overflow-hidden mt-10 scroll-mt-24`}>
            {loadingPlans ? (
              <div className="flex flex-col items-center justify-center py-16">
                 <Loader2 className="animate-spin text-blue-600 mb-2" size={32} />
                 <p className={`font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Fetching best plans for you...</p>
              </div>
            ) : planCategories.length > 0 ? (
              <>
                <div className={`flex overflow-x-auto border-b hide-scrollbar ${isDark ? 'bg-black/20 border-white/10' : 'bg-gray-100 border-gray-200'}`}>
                   {planCategories.map((cat) => (
                     <button 
                       key={cat} 
                       onClick={() => setActiveCategory(cat)}
                       className={`px-6 py-3 text-sm font-bold whitespace-nowrap transition-colors ${activeCategory === cat ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : isDark ? 'text-gray-400 hover:bg-white/5' : 'text-gray-600 hover:bg-gray-200'}`}
                     >
                       {cat}
                     </button>
                   ))}
                </div>
                <div className={`divide-y max-h-[500px] overflow-y-auto ${isDark ? 'divide-white/10' : 'divide-gray-100'}`}>
                   {plans[activeCategory]?.map((plan, idx) => (
                     <div key={idx} className={`grid grid-cols-12 p-4 items-center group transition ${isDark ? 'hover:bg-white/5' : 'hover:bg-blue-50/50'}`}>
                        <div className="col-span-3 sm:col-span-2 text-blue-600 font-bold text-xl">₹{plan.rs || plan.Amount}</div>
                        <div className={`col-span-3 sm:col-span-2 text-sm font-medium flex flex-col ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                           <span className={`text-xs uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Validity</span>
                           <span>{plan.validity || plan.Validity || 'NA'}</span>
                        </div>
                        <div className={`col-span-6 sm:col-span-6 text-xs pr-4 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {plan.desc || plan.Description || 'Recharge Plan'}
                        </div>
                        <div className="col-span-12 sm:col-span-2 text-right mt-3 sm:mt-0">
                           <button 
                             onClick={() => {
                               setAmount(plan.rs || plan.Amount);
                               setSelectedPlanDetails(plan);
                               window.scrollTo({ top: 0, behavior: 'smooth' });
                             }}
                             className="border-2 border-blue-600 text-blue-600 text-xs font-bold py-1.5 px-6 rounded-full hover:bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:text-white transition w-full sm:w-auto"
                           >
                             SELECT
                           </button>
                        </div>
                     </div>
                   ))}
                </div>
              </>
            ) : planError ? (
              <div className="py-12 text-center text-red-500">
                 <AlertCircle size={48} className={`mx-auto mb-3 opacity-70`} />
                 <p className={`font-medium`}>{planError}</p>
              </div>
            ) : (
              <div className="py-12 text-center">
                 <Radio size={48} className={`mx-auto mb-3 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
                 <p className={`font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>No plans found for selected operator and circle.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MobileRechargePage;
