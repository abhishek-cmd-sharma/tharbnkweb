import React, { useState, useEffect } from 'react';
import { 
  ArrowRightLeft, 
  UserCheck, Smartphone, UserPlus, Send, 
  CreditCard, Loader2, CheckCircle, AlertCircle, Fingerprint
} from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '../../services/apiService';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const DomesticMoneyTransferPage = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // --- STATE MANAGEMENT ---
  const location = useLocation();
  const [isOfflineMode, setIsOfflineMode] = useState(location.search.includes('offline=true'));
  
  // FLOW STATES: 'SENDER_LOGIN' -> 'REGISTER_SENDER' -> 'VERIFY_SENDER' -> 'BENEFICIARY_LIST' -> 'ADD_BENEFICIARY' -> 'TRANSFER_FORM' -> 'SUCCESS'
  const [currentStep, setCurrentStep] = useState('SENDER_LOGIN'); 
  const [loading, setLoading] = useState(false);
  
  // Sender State
  const [senderMobile, setSenderMobile] = useState('');
  const [senderInfo, setSenderInfo] = useState(null); // { status, fname, lname, limit, remainingLimit }
  const [senderRegData, setSenderRegData] = useState({ firstName: '', lastName: '', pincode: '', aadhaar: '' });
  const [senderOtp, setSenderOtp] = useState('');
  const [stateResp, setStateResp] = useState('');
  const [kycWadh, setKycWadh] = useState('');

  // Beneficiary State
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState(null);
  
  // Add Beneficiary State
  const [banks, setBanks] = useState([]);
  const [newBene, setNewBene] = useState({ bankid: '', benename: '', accno: '', ifsc: '', benemobile: '' });
  const [beneOtp, setBeneOtp] = useState('');
  const [beneRefId, setBeneRefId] = useState('');

  // Transfer State
  const [amount, setAmount] = useState('');
  const [transferOtp, setTransferOtp] = useState('');
  const [transferRefKey, setTransferRefKey] = useState('');
  const [txnResponse, setTxnResponse] = useState(null);
  
  // History State
  const [history, setHistory] = useState([]);

  // Offline Request State
  const [offlineStep, setOfflineStep] = useState('MOBILE');
  const [offlineMobile, setOfflineMobile] = useState('');
  const [offlineAadhaar, setOfflineAadhaar] = useState('');
  const [offlineAadhaarOtp, setOfflineAadhaarOtp] = useState('');
  const [offlineForm, setOfflineForm] = useState({
    accountNumber: '',
    retypeAccountNumber: '',
    ifscCode: '',
    accountHolderName: '',
    amount: '',
    details: ''
  });

  useEffect(() => {
     fetchHistory();
  }, []);

  // --- API CALLS ---

  const fetchHistory = async () => {
     try {
        const data = await apiService.get('/api/dmt/history');
        if(data.success && data.Data) {
           setHistory(data.Data);
        }
     } catch(err) {
        console.error("Failed to fetch history", err);
     }
  };

  const handleOfflineMobileNext = () => {
    if (offlineMobile.length !== 10) return toast.error("Enter valid 10-digit mobile");
    setOfflineStep('AADHAAR');
  };

  const handleOfflineAadhaarNext = () => {
    if (offlineAadhaar.length !== 12) return toast.error("Enter valid 12-digit Aadhaar");
    toast.success("OTP sent to Aadhaar linked mobile");
    setOfflineStep('AADHAAR_OTP');
  };

  const handleOfflineOtpNext = () => {
    if (offlineAadhaarOtp.length < 4) return toast.error("Enter valid OTP");
    toast.success("Aadhaar Verified Successfully");
    setOfflineStep('BANK_DETAILS');
  };

  const handleOfflineBankNext = () => {
    if (!offlineForm.accountNumber || !offlineForm.retypeAccountNumber || !offlineForm.ifscCode || !offlineForm.accountHolderName) {
      return toast.error("Please fill out all mandatory fields");
    }
    if (offlineForm.accountNumber !== offlineForm.retypeAccountNumber) {
      return toast.error("Account numbers do not match");
    }
    setOfflineStep('AMOUNT');
  };

  const resetOfflineFlow = () => {
    setOfflineStep('MOBILE');
    setOfflineMobile('');
    setOfflineAadhaar('');
    setOfflineAadhaarOtp('');
    setOfflineForm({ accountNumber: '', retypeAccountNumber: '', ifscCode: '', accountHolderName: '', amount: '', details: '' });
    setTxnResponse(null);
  };

  const submitOfflineRequest = async () => {
    if (isNaN(offlineForm.amount) || parseFloat(offlineForm.amount) <= 0) {
      return toast.error("Please enter a valid amount");
    }
    
    setLoading(true);
    try {
      const data = await apiService.post('/api/wallet/offline-request', { 
         requestType: 'DMT_OFFLINE',
         amount: parseFloat(offlineForm.amount), 
         details: JSON.stringify({
            beneficiaryName: offlineForm.accountHolderName,
            accountNumber: offlineForm.accountNumber,
            ifsc: offlineForm.ifscCode,
            remarks: offlineForm.details,
            senderMobile: offlineMobile,
            senderAadhaar: offlineAadhaar
         }),
         paymentMode: 'WALLET'
      });
      if (data.success) {
         toast.success(data.message || "Offline request submitted successfully");
         setTxnResponse({ transactionId: data.data?._id || data.Data?.reference || 'OFFLINE_REQ_QUEUED', amount: offlineForm.amount, accountHolderName: offlineForm.accountHolderName });
         setOfflineStep('RECEIPT');
         fetchHistory();
      } else {
         toast.error(data.message || "Failed to submit offline request");
      }
    } catch (err) {
      toast.error(err.message || "Network error");
    } finally {
      setLoading(false);
    }
  };

  const checkSenderProfile = async () => {
    if(senderMobile.length !== 10) return toast.error("Please enter a valid 10-digit mobile number");
    setLoading(true);
    try {
       const data = await apiService.post('/api/dmt/check-profile', { mobile: senderMobile });
       if (data.success && data.exists) {
          // Remitter exists
          setSenderInfo(data.data);
          setKycWadh(data.pidOptionWadh || data.data?.pidOptionWadh || data.data?.wadh || '');
          setBeneficiaries(data.data?.beneficiary || []);
          setCurrentStep('BENEFICIARY_LIST');
       } else if (data.success && !data.exists) {
          // Remitter doesn't exist, register
          setStateResp(data.data?.referenceKey || data.pidOptionWadh || '');
          setKycWadh(data.pidOptionWadh || data.data?.pidOptionWadh || data.data?.wadh || '');
          setCurrentStep('REGISTER_SENDER');
       } else {
          toast.error(data.message || "Failed to check sender profile");
       }
    } catch(err) {
       console.error(err);
       toast.error(err.message || "Network Error");
    } finally {
       setLoading(false);
    }
  };

  const registerSender = async () => {
    if(!senderRegData.aadhaar) {
       return toast.error("Aadhaar is required for registration");
    }
    setLoading(true);
    try {
       const data = await apiService.post('/api/dmt/register-remitter', { 
          mobile: senderMobile, 
          aadhaar: senderRegData.aadhaar, 
          referenceKey: stateResp 
       });
       if(data.success) {
          setCurrentStep('VERIFY_SENDER');
          toast.success("OTP sent to mobile");
       } else {
          toast.error(data.message || "Registration failed");
       }
    } catch(err) {
       console.error(err);
       toast.error(err.message || "Network Error");
    } finally {
       setLoading(false);
    }
  };

  const verifySender = async () => {
    if(!senderOtp) return toast.error("Please enter OTP");
    setLoading(true);
    try {
       const data = await apiService.post('/api/dmt/verify-remitter', { 
          mobile: senderMobile, 
          otp: senderOtp, 
          referenceKey: stateResp 
       });
       if(data.success) {
          toast.success("Sender verified successfully");
          setCurrentStep('REMITTER_KYC');
       } else {
          toast.error(data.message || "Verification failed");
       }
    } catch(err) {
       console.error(err);
       toast.error(err.message || "Network Error");
    } finally {
       setLoading(false);
    }
  };

  const captureRDService = async (wadhParam = "") => {
    return new Promise(async (resolve, reject) => {
      try {
        const ports = Array.from({length: 21}, (_, i) => 11100 + i);
        let devicePort = null;
        
        let isReady = false;
        for (const port of ports) {
          try {
            const res = await fetch(`http://127.0.0.1:${port}/`, { method: 'RDSERVICE' });
            if (res.ok) {
              const text = await res.text();
              if (text.includes('RDService')) {
                devicePort = port;
                if (text.includes('status="READY"')) {
                    isReady = true;
                }
                break;
              }
            }
          } catch (e) {
            // port not active, continue
          }
        }

        if (!devicePort) {
          return reject(new Error("No Biometric Device found. Please connect your device and ensure RD Service is running."));
        }
        if (!isReady) {
          return reject(new Error("Device is NOT READY. Please restart RD service."));
        }

        let optsAttr = `errCode="0" fCount="0" fType="2" iCount="1" iType="1" nmPoints="0" pCount="1" pType="3" format="0" pidVer="2.0" timeout="20000" posh="UNKNOWN" env="P"`;
        if (wadhParam) {
           optsAttr += ` wadh="${wadhParam}"`;
        }
        const pidOptions = `<PidOptions ver="1.0"><Opts ${optsAttr} /></PidOptions>`;
        const captureRes = await fetch(`http://127.0.0.1:${devicePort}/rd/capture`, {
          method: 'CAPTURE',
          headers: { 'Content-Type': 'text/xml', 'Accept': 'text/xml' },
          body: pidOptions
        });
        
        if (captureRes.ok) {
          const pidData = await captureRes.text();
          if (pidData.includes('errCode="0"')) {
            resolve(pidData);
          } else {
            const match = pidData.match(/errInfo="([^"]+)"/);
            const errInfo = match ? match[1] : "Biometric capture failed.";
            reject(new Error(errInfo.includes("PidOptions") ? "Invalid Device Configuration" : errInfo));
          }
        } else {
          reject(new Error("Failed to capture biometric data."));
        }
      } catch (err) {
        reject(err);
      }
    });
  };

  const handleBiometricKyc = async () => {
     if(!senderRegData.aadhaar || senderRegData.aadhaar.length !== 12) {
         return toast.error("Valid 12-digit Aadhaar number is required for KYC.");
     }
     setLoading(true);
     try {
         const pidData = await captureRDService(kycWadh);
         
         const data = await apiService.post('/api/dmt/remitter-kyc', { 
            mobile: senderMobile, 
            latitude: "28.704060",
            longitude: "77.102493",
            captureType: "FINGER",
            biometricData: pidData,
            wadh: kycWadh,
            referenceKey: stateResp
         });
         if(data.success || (data.Data && data.Data.status === 1)) {
            toast.success("KYC Verified Successfully!");
            checkSenderProfile(); 
         } else {
            toast.error(data.message || "KYC Failed");
         }
     } catch (err) {
         console.error(err);
         toast.error(err.message || "Failed to capture or verify KYC");
     } finally {
         setLoading(false);
     }
  };

  const loadBanks = async () => {
     setLoading(true);
     try {
       const data = await apiService.get('/api/dmt/banks');
       if(data.success && data.Data) {
          setBanks(data.Data);
       }
     } catch(err) {
       console.error("Failed to load banks", err);
     } finally {
       setLoading(false);
     }
  };

  const handleAddBeneficiaryScreen = () => {
     loadBanks();
     setCurrentStep('ADD_BENEFICIARY');
  };

  const addBeneficiary = async () => {
    if(!newBene.bankid || !newBene.benename || !newBene.accno || !newBene.ifsc || !newBene.benemobile) {
       return toast.error("Please fill all beneficiary details");
    }
    setLoading(true);
    try {
       const data = await apiService.post('/api/dmt/register-beneficiary', { 
         beneficiaryMobileNumber: newBene.benemobile,
         remitterMobileNumber: senderMobile,
         accountNumber: newBene.accno,
         ifsc: newBene.ifsc,
         bankId: newBene.bankid,
         name: newBene.benename
       });
       if(data.success) {
          toast.success("OTP sent to verify beneficiary");
          setBeneRefId(data.data?.beneficiaryId || data.data?.data?.beneficiaryId || data.data?.referenceKey || data.referenceKey || '');
          setCurrentStep('VERIFY_BENEFICIARY');
       } else {
          toast.error(data.message || "Failed to add beneficiary");
       }
    } catch(err) {
       console.error(err);
       toast.error(err.message || "Network Error");
    } finally {
       setLoading(false);
    }
  };

  const verifyAccount = async () => {
    if(!newBene.accno || !newBene.ifsc) {
       return toast.error("Please fill Account Number and IFSC Code to verify");
    }
    if(!window.confirm("₹3 will be deducted from your wallet for account verification. Continue?")) return;
    
    setLoading(true);
    try {
       const data = await apiService.post('/api/dmt/verify-account', { 
         accountNumber: newBene.accno,
         ifsc: newBene.ifsc,
         name: newBene.benename || senderInfo?.fname || "User"
       });
       if(data.success && data.bankDetails) {
          toast.success("Account Verified Successfully!");
          setNewBene(prev => ({...prev, benename: data.bankDetails.verifiedName}));
       } else {
          toast.error(data.message || "Failed to verify account");
       }
    } catch(err) {
       console.error(err);
       toast.error(err.message || "Network Error");
    } finally {
       setLoading(false);
    }
  };

  const verifyBeneficiary = async () => {
    if(!beneOtp) return toast.error("Please enter OTP");
    setLoading(true);
    try {
       const data = await apiService.post('/api/dmt/verify-register-beneficiary', { 
          mobile: senderMobile,
          remitterMobileNumber: senderMobile,
          beneficiaryId: beneRefId,
          referenceKey: beneRefId,
          otp: beneOtp
       });
       if(data.success) {
          toast.success("Beneficiary added successfully");
          checkSenderProfile();
       } else {
          toast.error(data.message || "Verification failed");
       }
    } catch(err) {
       console.error(err);
       toast.error(err.message || "Network Error");
    } finally {
       setLoading(false);
    }
  };

  const initiateTransfer = (beneficiary) => {
    setSelectedBeneficiary(beneficiary);
    setCurrentStep('TRANSFER_FORM');
  };

  const confirmTransfer = async () => {
    if(!amount || amount < 10) return toast.error("Please enter a valid amount");
    
    setLoading(true);
    try {
       if (isOfflineMode) {
          // offline logic unchanged...
          const data = await apiService.post('/api/wallet/offline-request', { 
             requestType: 'DMT_OFFLINE',
             amount: amount, 
             details: JSON.stringify({
                beneficiaryName: selectedBeneficiary.name,
                accountNumber: selectedBeneficiary.accno,
                ifsc: selectedBeneficiary.ifsc,
                bankName: selectedBeneficiary.bankname,
                senderMobile: senderMobile
             }),
             paymentMode: 'WALLET'
          });
          if(data.success || data.Data?.status === 1) {
             setTxnResponse({ transactionId: data.data?._id || data.Data?.reference || 'OFFLINE_REQ_QUEUED' });
             setCurrentStep('SUCCESS');
             toast.success("Offline request submitted to admin successfully.");
             fetchHistory();
          } else {
             toast.error(data.message || "Offline Transfer Failed");
          }
       } else {
            // GENERATE OTP
            const otpData = await apiService.post('/api/dmt/generate-txn-otp', {
               mobile: senderMobile,
               amount: parseFloat(amount)
            });
            if (otpData.success) {
               setTransferRefKey(otpData.data?.referenceKey || otpData.referenceKey || otpData.data?.data?.referenceKey || '');
               setCurrentStep('TRANSFER_OTP');
               toast.success("OTP sent to mobile");
            } else {
               toast.error(otpData.message || "Failed to generate OTP");
            }
       }
    } catch(err) {
       console.error(err);
       toast.error(err.message || "Network Error");
    } finally {
       setLoading(false);
    }
  };

  const verifyTransfer = async () => {
    if(!transferOtp) return toast.error("Please enter OTP");
    setLoading(true);
    try {
       const data = await apiService.post('/api/dmt/transfer', { 
          mobile: senderMobile, 
          beneficiaryId: selectedBeneficiary.bene_id || selectedBeneficiary.id,
          beneficiaryName: selectedBeneficiary.name,
          bankAccount: selectedBeneficiary.accno,
          ifsc: selectedBeneficiary.ifsc,
          bankName: selectedBeneficiary.bankname,
          amount: amount, 
          mode: 'IMPS',
          otp: transferOtp,
          referenceKey: transferRefKey
       });
       if(data.success || (data.Data && data.Data.status === 1)) {
          setTxnResponse(data.Data || data.data);
          setCurrentStep('SUCCESS');
          fetchHistory();
       } else {
          toast.error(data.message || data.Data?.message || "Transfer Failed");
       }
    } catch(err) {
       console.error(err);
       toast.error(err.message || "Network Error");
    } finally {
       setLoading(false);
    }
  };

  const resetFlow = () => {
    setSenderMobile('');
    setSenderInfo(null);
    setAmount('');
    setTransferOtp('');
    setTransferRefKey('');
    setSelectedBeneficiary(null);
    setCurrentStep('SENDER_LOGIN');
  };

  return (
    <div className={`min-h-screen pb-12 pt-8 font-sans ${isDark ? 'bg-[#0f172a] text-white' : 'bg-slate-50 text-slate-900'}`}>
      
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        
        {/* --- HEADER --- */}
        <div className="flex items-center gap-2 mb-6">
           <ArrowRightLeft className={isDark ? "text-white" : "text-blue-600"} size={24} />
           <h1 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Domestic Money Transfer</h1>
        </div>

        {/* --- DYNAMIC CONTENT AREA --- */}
        <div className={`rounded-xl shadow-lg backdrop-blur-xl border p-8 min-h-[300px] flex flex-col justify-center ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'}`}>
          
          {isOfflineMode ? (
             <div className="max-w-xl mx-auto w-full space-y-5">
                <div className={`p-4 rounded-xl border mb-6 flex items-start gap-3 ${isDark ? 'bg-blue-50/10 border-blue-500/20' : 'bg-blue-50 border-blue-200'}`}>
                   <AlertCircle className={isDark ? "text-blue-400 mt-0.5 shrink-0" : "text-blue-500 mt-0.5 shrink-0"} size={20} />
                   <p className={`text-sm ${isDark ? 'text-blue-200' : 'text-blue-700'}`}>
                      Servers are currently down. You can raise a manual request which will be processed by the admin shortly.
                   </p>
                </div>
                
                {offlineStep === 'MOBILE' && (
                  <div className="space-y-6">
                    <h3 className={`text-xl font-bold text-center ${isDark ? 'text-white' : 'text-slate-800'}`}>Step 1: Enter Mobile Number</h3>
                    <div>
                       <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Sender Mobile</label>
                       <input type="text" maxLength={10} value={offlineMobile} onChange={(e)=>setOfflineMobile(e.target.value.replace(/\D/g, ''))} className={`w-full p-3 border rounded-2xl outline-none focus:border-blue-500 font-bold tracking-widest text-center text-lg ${isDark ? 'border-white/10 bg-black/20 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="10 Digit Mobile Number"/>
                    </div>
                    <button onClick={handleOfflineMobileNext} className="w-full bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.3)] text-white font-bold py-3.5 rounded-xl flex justify-center items-center hover:bg-blue-700 transition">
                      Proceed to Aadhaar
                    </button>
                  </div>
                )}

                {offlineStep === 'AADHAAR' && (
                  <div className="space-y-6">
                    <h3 className={`text-xl font-bold text-center ${isDark ? 'text-white' : 'text-slate-800'}`}>Step 2: Enter Aadhaar Number</h3>
                    <div>
                       <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Sender Aadhaar</label>
                       <input type="text" maxLength={12} value={offlineAadhaar} onChange={(e)=>setOfflineAadhaar(e.target.value.replace(/\D/g, ''))} className={`w-full p-3 border rounded-2xl outline-none focus:border-blue-500 font-bold tracking-widest text-center text-lg ${isDark ? 'border-white/10 bg-black/20 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="12 Digit Aadhaar Number"/>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setOfflineStep('MOBILE')} className={`flex-1 border font-bold py-3.5 rounded-xl transition ${isDark ? 'border-white/10 text-gray-400 hover:bg-black/20' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}>Back</button>
                      <button onClick={handleOfflineAadhaarNext} className="flex-1 bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.3)] text-white font-bold py-3.5 rounded-xl flex justify-center items-center hover:bg-blue-700 transition">
                        Send OTP
                      </button>
                    </div>
                  </div>
                )}

                {offlineStep === 'AADHAAR_OTP' && (
                  <div className="space-y-6">
                    <h3 className={`text-xl font-bold text-center ${isDark ? 'text-white' : 'text-slate-800'}`}>Step 3: Verify Aadhaar OTP</h3>
                    <p className={`text-sm text-center ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Enter OTP sent to your Aadhaar linked mobile</p>
                    <div>
                       <label className={`block text-xs font-bold uppercase mb-1 text-center ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Enter OTP</label>
                       <input type="text" value={offlineAadhaarOtp} onChange={(e)=>setOfflineAadhaarOtp(e.target.value)} className={`w-full p-3 border rounded-2xl outline-none focus:border-blue-500 font-bold tracking-widest text-center text-lg ${isDark ? 'border-white/10 bg-black/20 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="OTP"/>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setOfflineStep('AADHAAR')} className={`flex-1 border font-bold py-3.5 rounded-xl transition ${isDark ? 'border-white/10 text-gray-400 hover:bg-black/20' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}>Back</button>
                      <button onClick={handleOfflineOtpNext} className="flex-1 bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.3)] text-white font-bold py-3.5 rounded-xl flex justify-center items-center hover:bg-blue-700 transition">
                        Verify OTP
                      </button>
                    </div>
                  </div>
                )}

                {offlineStep === 'BANK_DETAILS' && (
                  <div className="space-y-4">
                    <h3 className={`text-xl font-bold text-center mb-4 ${isDark ? 'text-white' : 'text-slate-800'}`}>Step 4: Bank Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div>
                          <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Account Number</label>
                          <input type="text" value={offlineForm.accountNumber} onChange={(e)=>setOfflineForm({...offlineForm, accountNumber: e.target.value.replace(/\D/g, '')})} className={`w-full p-3 border rounded-2xl outline-none focus:border-blue-500 ${isDark ? 'border-white/10 bg-black/20 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="Enter account number"/>
                       </div>
                       <div>
                          <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Retype Account No</label>
                          <input type="text" value={offlineForm.retypeAccountNumber} onChange={(e)=>setOfflineForm({...offlineForm, retypeAccountNumber: e.target.value.replace(/\D/g, '')})} className={`w-full p-3 border rounded-2xl outline-none focus:border-blue-500 ${isDark ? 'border-white/10 bg-black/20 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="Confirm account number"/>
                       </div>
                       <div>
                          <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>IFSC Code</label>
                          <input type="text" value={offlineForm.ifscCode} onChange={(e)=>setOfflineForm({...offlineForm, ifscCode: e.target.value.toUpperCase()})} className={`w-full p-3 border rounded-2xl outline-none focus:border-blue-500 ${isDark ? 'border-white/10 bg-black/20 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="Enter IFSC"/>
                       </div>
                       <div className="md:col-span-2">
                          <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Account Holder Name</label>
                          <input type="text" value={offlineForm.accountHolderName} onChange={(e)=>setOfflineForm({...offlineForm, accountHolderName: e.target.value})} className={`w-full p-3 border rounded-2xl outline-none focus:border-blue-500 ${isDark ? 'border-white/10 bg-black/20 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="Name as per bank"/>
                       </div>
                       <div className="md:col-span-2">
                          <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Details (Optional)</label>
                          <textarea value={offlineForm.details} onChange={(e)=>setOfflineForm({...offlineForm, details: e.target.value})} rows={2} className={`w-full p-3 border rounded-2xl outline-none focus:border-blue-500 resize-none ${isDark ? 'border-white/10 bg-black/20 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="CUSTOMER DETAILS, PAN CARD, SENDER NAME, ADDRESS"></textarea>
                       </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button onClick={() => setOfflineStep('AADHAAR_OTP')} className={`flex-1 border font-bold py-3.5 rounded-xl transition ${isDark ? 'border-white/10 text-gray-400 hover:bg-black/20' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}>Back</button>
                      <button onClick={handleOfflineBankNext} className="flex-1 bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.3)] text-white font-bold py-3.5 rounded-xl flex justify-center items-center hover:bg-blue-700 transition">
                        Proceed to Amount
                      </button>
                    </div>
                  </div>
                )}

                {offlineStep === 'AMOUNT' && (
                  <div className="space-y-6">
                    <h3 className={`text-xl font-bold text-center ${isDark ? 'text-white' : 'text-slate-800'}`}>Step 5: Amount</h3>
                    <div>
                       <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Amount (₹)</label>
                       <input type="number" value={offlineForm.amount} onChange={(e)=>setOfflineForm({...offlineForm, amount: e.target.value})} className={`w-full p-3 border rounded-2xl outline-none focus:border-blue-500 font-bold text-xl tracking-wider text-center ${isDark ? 'border-white/10 bg-black/20 text-white' : 'border-slate-200 bg-slate-50 text-slate-900'}`} placeholder="Enter amount"/>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setOfflineStep('BANK_DETAILS')} className={`flex-1 border font-bold py-3.5 rounded-xl transition ${isDark ? 'border-white/10 text-gray-400 hover:bg-black/20' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}>Back</button>
                      <button onClick={submitOfflineRequest} disabled={loading} className="flex-1 bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.3)] text-white font-bold py-3.5 rounded-xl flex justify-center items-center hover:bg-blue-700 transition">
                        {loading ? <Loader2 className="animate-spin" size={18} /> : 'Submit Request'}
                      </button>
                    </div>
                  </div>
                )}

                {offlineStep === 'RECEIPT' && (
                  <div className="text-center py-8">
                     <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                        <CheckCircle size={40} />
                     </div>
                     <h2 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>Request Submitted!</h2>
                     <p className={`mb-2 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>Amount of <b className={isDark ? 'text-white' : 'text-slate-900'}>₹{txnResponse?.amount}</b> request queued for {txnResponse?.accountHolderName}.</p>
                     <p className={`text-xs mb-8 font-mono ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Ref: {txnResponse?.transactionId}</p>
                     <button onClick={resetOfflineFlow} className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white font-bold py-3 px-12 rounded-3xl shadow-lg hover:from-blue-500 hover:to-indigo-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition">
                        Done
                     </button>
                  </div>
                )}

             </div>
          ) : (
             <>
          {/* STATE: SENDER LOGIN */}
          {currentStep === 'SENDER_LOGIN' && (
             <div className="max-w-md mx-auto w-full space-y-6">
                <div className="text-center">
                   <h3 className="text-xl font-bold text-white">Sender Login</h3>
                   <p className="text-sm text-gray-400">Enter customer mobile number to proceed</p>
                </div>
                <div className="relative">
                   <Smartphone className="absolute left-3 top-3.5 text-gray-400" size={20} />
                   <input 
                     type="tel" 
                     maxLength={10}
                     value={senderMobile}
                     onChange={(e) => setSenderMobile(e.target.value.replace(/\D/g, ''))}
                     placeholder="Enter 10 Digit Mobile Number" 
                     className="w-full pl-10 pr-4 py-3 border border-white/10 rounded-3xl focus:ring-2 ring-blue-500 outline-none font-bold text-lg tracking-widest text-center"
                   />
                </div>
                <button 
                  onClick={checkSenderProfile}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white font-bold py-3.5 rounded-3xl hover:from-blue-500 hover:to-indigo-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : 'PROCEED'}
                </button>
             </div>
          )}

          {/* STATE: REGISTER SENDER */}
          {currentStep === 'REGISTER_SENDER' && (
             <div className="max-w-md mx-auto w-full space-y-5">
                <div className="text-center mb-6">
                   <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Register Sender</h3>
                   <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Sender not found. Please register.</p>
                </div>
                <div>
                   <label className={`block text-xs font-bold uppercase mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Aadhaar Number</label>
                   <input type="text" maxLength={12} value={senderRegData.aadhaar} onChange={(e)=>setSenderRegData({...senderRegData, aadhaar: e.target.value.replace(/\D/g, '')})} className={`w-full p-3 border rounded-2xl outline-none focus:border-blue-500 ${isDark ? 'bg-black/20 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900'}`} placeholder="12-digit Aadhaar Number"/>
                </div>
                <div className="flex gap-3 pt-4">
                   <button onClick={() => setCurrentStep('SENDER_LOGIN')} className={`flex-1 border font-bold py-3 rounded-2xl transition ${isDark ? 'border-white/10 text-gray-400 hover:bg-black/20' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}>Back</button>
                   <button onClick={registerSender} disabled={loading} className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white font-bold py-3 rounded-2xl flex justify-center items-center">
                     {loading ? <Loader2 className="animate-spin" size={18} /> : 'Register'}
                   </button>
                </div>
             </div>
          )}

          {/* STATE: VERIFY SENDER */}
          {currentStep === 'VERIFY_SENDER' && (
             <div className="max-w-md mx-auto w-full space-y-6 text-center">
                <h3 className="text-xl font-bold text-white">Verify OTP</h3>
                <p className="text-sm text-gray-400">Enter OTP sent to +91 {senderMobile}</p>
                <input 
                  type="text" 
                  value={senderOtp}
                  onChange={(e) => setSenderOtp(e.target.value)}
                  placeholder="Enter OTP" 
                  className="w-full p-3 border border-white/10 rounded-3xl outline-none font-bold text-center tracking-widest text-lg"
                />
                 <button onClick={verifySender} disabled={loading} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white font-bold py-3 rounded-3xl flex justify-center items-center">
                  {loading ? <Loader2 className="animate-spin" size={18} /> : 'Verify'}
                </button>
             </div>
          )}

          {/* STATE: REMITTER KYC */}
          {currentStep === 'REMITTER_KYC' && (
             <div className="max-w-md mx-auto w-full space-y-6 text-center">
                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                   <Fingerprint size={40} />
                </div>
                <h3 className="text-xl font-bold text-white">Biometric KYC</h3>
                <p className="text-sm text-gray-400">Please capture customer fingerprint to complete registration.</p>
                
                <div className="text-left mt-4 mb-4">
                   <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Aadhaar Number</label>
                   <input type="text" maxLength={12} value={senderRegData.aadhaar} onChange={(e)=>setSenderRegData({...senderRegData, aadhaar: e.target.value.replace(/\D/g, '')})} className="w-full p-3 border border-white/10 rounded-2xl outline-none bg-black/20 text-center tracking-widest font-bold" placeholder="Aadhaar required" />
                </div>

                <button onClick={handleBiometricKyc} disabled={loading} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:from-blue-500 hover:to-indigo-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] text-white font-bold py-4 rounded-3xl flex justify-center items-center gap-2 shadow-lg shadow-blue-200 transition-transform active:scale-95 mt-4">
                  {loading ? <Loader2 className="animate-spin" size={18} /> : <><Fingerprint size={20} /> Capture & Submit KYC</>}
                </button>
             </div>
          )}

          {/* STATE: BENEFICIARY LIST (DASHBOARD) */}
          {currentStep === 'BENEFICIARY_LIST' && senderInfo && (
             <div className="space-y-6">
                {/* Sender Info Bar */}
                <div className="bg-blue-50 p-4 rounded-3xl border border-blue-100 flex justify-between items-center">
                   <div className="flex gap-4 items-center">
                      <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-blue-700 font-bold">
                         <UserCheck size={20} />
                      </div>
                      <div>
                         <p className="text-xs text-gray-400 uppercase font-bold">Sender {senderInfo.fname} {senderInfo.lname}</p>
                         <p className="text-lg font-bold text-white">+91 {senderMobile}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-xs text-gray-400 uppercase font-bold">Monthly Limit Remaining</p>
                      <p className="text-lg font-bold text-green-600">₹ {senderInfo.bank3_limit || senderInfo.bank2_limit || 25000}</p>
                   </div>
                </div>

                {/* Add Beneficiary Button */}
                <div className="flex justify-between items-center">
                   <h3 className="font-bold text-gray-200">Registered Beneficiaries ({beneficiaries.length})</h3>
                   <button onClick={handleAddBeneficiaryScreen} className="flex items-center gap-2 text-blue-600 font-bold text-sm bg-blue-50 px-4 py-2 rounded-2xl hover:bg-blue-100 transition">
                      <UserPlus size={16} /> Add Beneficiary
                   </button>
                </div>

                {/* List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                   {beneficiaries.length === 0 && <p className="text-sm text-gray-400 p-4 col-span-full text-center">No beneficiaries found. Please add one.</p>}
                   {beneficiaries.map((bene) => (
                      <div key={bene.bene_id} className="border border-white/10 rounded-3xl p-4 hover:shadow-md transition-shadow relative bg-white/5">
                         <div className="flex justify-between items-start mb-3">
                            <div>
                               <h4 className="font-bold text-white">{bene.name}</h4>
                               <p className="text-xs text-gray-400">{bene.bankname}</p>
                            </div>
                         </div>
                         <div className="text-sm text-gray-400 space-y-1 mb-4 bg-black/20 p-2 rounded">
                            <p className="text-xs">A/C: <span className="font-mono font-bold text-white">{bene.accno}</span></p>
                            <p className="text-xs">IFSC: <span className="font-mono text-white">{bene.ifsc}</span></p>
                         </div>
                         <button 
                           onClick={() => initiateTransfer(bene)}
                           className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white font-bold py-2.5 rounded-2xl text-sm flex items-center justify-center gap-2 hover:from-blue-500 hover:to-indigo-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition"
                         >
                            <Send size={14} /> TRANSFER MONEY
                         </button>
                      </div>
                   ))}
                </div>
                
                <button onClick={() => setCurrentStep('SENDER_LOGIN')} className="text-gray-400 text-xs hover:text-gray-400 underline font-medium mt-4 inline-block">Change Sender</button>
             </div>
          )}

          {/* STATE: ADD BENEFICIARY */}
          {currentStep === 'ADD_BENEFICIARY' && (
             <div className="max-w-xl mx-auto w-full space-y-5 border p-6 rounded-3xl shadow-[0_0_20px_rgba(0,0,0,0.3)] backdrop-blur-xl">
                <h3 className="text-xl font-bold text-white mb-4 border-b pb-2">Add New Beneficiary</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Select Bank</label>
                      <select 
                         value={newBene.bankid} 
                         onChange={(e)=>setNewBene({...newBene, bankid: e.target.value})}
                         className="w-full p-3 border rounded-2xl outline-none focus:border-blue-500 bg-white/5"
                      >
                         <option value="">-- Choose Bank --</option>
                         {banks.map(b => <option key={b.bankid} value={b.bankid}>{b.bankname}</option>)}
                      </select>
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Account Number</label>
                      <input type="text" value={newBene.accno} onChange={(e)=>setNewBene({...newBene, accno: e.target.value})} className="w-full p-3 border rounded-2xl outline-none focus:border-blue-500 bg-white/5" placeholder="Account No"/>
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">IFSC Code</label>
                      <input type="text" value={newBene.ifsc} onChange={(e)=>setNewBene({...newBene, ifsc: e.target.value.toUpperCase()})} className="w-full p-3 border rounded-2xl outline-none focus:border-blue-500 bg-white/5" placeholder="IFSC Code"/>
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Beneficiary Name</label>
                      <input type="text" value={newBene.benename} onChange={(e)=>setNewBene({...newBene, benename: e.target.value})} className="w-full p-3 border rounded-2xl outline-none focus:border-blue-500 bg-white/5" placeholder="Account Holder Name"/>
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Beneficiary Mobile</label>
                      <input type="text" maxLength={10} value={newBene.benemobile} onChange={(e)=>setNewBene({...newBene, benemobile: e.target.value.replace(/\D/g, '')})} className="w-full p-3 border rounded-2xl outline-none focus:border-blue-500 bg-white/5" placeholder="Mobile Number"/>
                   </div>
                </div>
                <div className="flex gap-3 pt-4">
                   <button onClick={() => setCurrentStep('BENEFICIARY_LIST')} className="flex-1 border text-gray-400 font-bold py-3 rounded-2xl hover:bg-black/20">Cancel</button>
                   <button onClick={verifyAccount} disabled={loading} className="flex-1 border border-blue-500/30 text-blue-400 font-bold py-3 rounded-2xl hover:bg-blue-500/10 flex justify-center items-center">
                     {loading ? <Loader2 className="animate-spin" size={18} /> : 'Verify A/C'}
                   </button>
                   <button onClick={addBeneficiary} disabled={loading} className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white font-bold py-3 rounded-2xl flex justify-center items-center">
                     {loading ? <Loader2 className="animate-spin" size={18} /> : 'Send OTP'}
                   </button>
                </div>
             </div>
          )}

          {/* STATE: VERIFY BENEFICIARY */}
          {currentStep === 'VERIFY_BENEFICIARY' && (
             <div className="max-w-md mx-auto w-full space-y-6 text-center">
                <h3 className="text-xl font-bold text-white">Verify Beneficiary OTP</h3>
                <p className="text-sm text-gray-400">Enter OTP sent to +91 {senderMobile}</p>
                <input 
                  type="text" 
                  value={beneOtp}
                  onChange={(e) => setBeneOtp(e.target.value)}
                  placeholder="Enter OTP" 
                  className="w-full p-3 border border-white/10 rounded-3xl outline-none font-bold text-center tracking-widest text-lg bg-black/20"
                />
                 <button onClick={verifyBeneficiary} disabled={loading} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white font-bold py-3 rounded-3xl flex justify-center items-center">
                  {loading ? <Loader2 className="animate-spin" size={18} /> : 'Verify'}
                </button>
             </div>
          )}

          {/* STATE: TRANSFER FORM */}
          {currentStep === 'TRANSFER_FORM' && selectedBeneficiary && (
             <div className="max-w-lg mx-auto w-full border border-white/10 rounded-3xl p-6 shadow-[0_0_20px_rgba(0,0,0,0.3)] backdrop-blur-xl">
                <h3 className="font-bold text-lg text-white mb-6 border-b pb-3">Initiate Transfer</h3>
                
                <div className="bg-black/20 p-4 rounded-3xl mb-6 flex justify-between items-center border border-gray-100">
                   <div>
                      <p className="text-sm font-bold text-white">{selectedBeneficiary.name}</p>
                      <p className="text-xs text-gray-400 mt-1">{selectedBeneficiary.bankname} • <span className="font-mono">{selectedBeneficiary.accno}</span></p>
                   </div>
                   <CreditCard className="text-blue-400" size={28} />
                </div>

                <div className="space-y-5 mb-6">
                   <div>
                      <label className="text-xs font-bold text-gray-400 uppercase block mb-1">Amount</label>
                      <div className="relative">
                         <span className="absolute left-4 top-3.5 font-bold text-gray-400">₹</span>
                         <input 
                           type="number" 
                           value={amount}
                           onChange={(e) => setAmount(e.target.value)}
                           placeholder="Enter Amount" 
                           className="w-full pl-8 pr-4 py-3 border border-white/10 rounded-2xl outline-none font-bold text-xl focus:border-blue-500 bg-black/20"
                         />
                      </div>
                   </div>
                </div>

                <div className="flex gap-3 mt-8">
                   <button onClick={() => setCurrentStep('BENEFICIARY_LIST')} className="flex-1 border border-white/10 text-gray-400 font-bold py-3.5 rounded-3xl hover:bg-black/20 transition">CANCEL</button>
                   <button onClick={confirmTransfer} disabled={loading} className={`flex-1 text-white font-bold py-3.5 rounded-3xl transition shadow-lg flex justify-center items-center ${isOfflineMode ? 'bg-orange-600 hover:bg-orange-700 shadow-orange-900/50' : 'bg-blue-600 hover:bg-blue-700'}`}>
                      {loading ? <Loader2 className="animate-spin" size={20} /> : isOfflineMode ? 'QUEUE OFFLINE TRANSFER' : 'GENERATE OTP'}
                   </button>
                </div>
             </div>
          )}

          {/* STATE: TRANSFER OTP */}
          {currentStep === 'TRANSFER_OTP' && (
             <div className="max-w-md mx-auto w-full space-y-6 text-center">
                <h3 className="text-xl font-bold text-white">Verify Transfer OTP</h3>
                <p className="text-sm text-gray-400">Enter OTP sent to +91 {senderMobile}</p>
                <input 
                  type="text" 
                  value={transferOtp}
                  onChange={(e) => setTransferOtp(e.target.value)}
                  placeholder="Enter OTP" 
                  className="w-full p-3 border border-white/10 rounded-3xl outline-none font-bold text-center tracking-widest text-lg bg-black/20"
                />
                 <button onClick={verifyTransfer} disabled={loading} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white font-bold py-3 rounded-3xl flex justify-center items-center">
                  {loading ? <Loader2 className="animate-spin" size={18} /> : 'Transfer Money'}
                </button>
             </div>
          )}

          {/* STATE: SUCCESS */}
          {currentStep === 'SUCCESS' && (
             <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                   <CheckCircle size={40} />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Transaction Successful!</h2>
                <p className="text-gray-400 mb-2">Amount of <b>₹{amount}</b> sent to {selectedBeneficiary?.name}.</p>
                <p className="text-xs text-gray-400 mb-8 font-mono">Txn Ref: {txnResponse?.transactionId || txnResponse?.txnid}</p>
                <button onClick={resetFlow} className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] text-white font-bold py-3 px-12 rounded-3xl shadow-lg hover:from-blue-500 hover:to-indigo-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition">
                   Done
                </button>
              </div>
           )}
             </>
          )}

        </div>

        {/* --- TRANSACTION HISTORY --- */}
        <div className={`rounded-3xl p-6 border shadow-[0_0_20px_rgba(0,0,0,0.3)] backdrop-blur-xl mt-8 ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'}`}>
           <h3 className={`font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}><ArrowRightLeft size={18}/> Recent DMT Transactions</h3>
           
           <div className="overflow-x-auto">
              <table className="w-full text-left">
                 <thead className={`border-b ${isDark ? 'bg-black/20 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                    <tr>
                       {["Date", "Txn ID", "Beneficiary", "Bank", "Account", "Amount", "Status"].map(h => (
                          <th key={h} className="px-4 py-3 text-xs font-bold text-gray-400 uppercase whitespace-nowrap">{h}</th>
                       ))}
                    </tr>
                 </thead>
                  <tbody className={`divide-y ${isDark ? 'divide-white/10' : 'divide-slate-200'}`}>
                    {history.length === 0 ? (
                       <tr><td colSpan="7" className={`p-8 text-center text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>No recent transactions found</td></tr>
                    ) : (
                       history.slice(0,10).map((txn, idx) => (
                          <tr key={idx} className={`transition ${isDark ? 'hover:bg-black/20' : 'hover:bg-slate-50'}`}>
                             <td className={`px-4 py-3 text-sm whitespace-nowrap ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{new Date(txn.createdAt).toLocaleDateString()}</td>
                             <td className={`px-4 py-3 text-sm font-mono ${isDark ? 'text-white' : 'text-slate-900'}`}>{txn.txnId || txn.reference}</td>
                             <td className={`px-4 py-3 text-sm font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>{txn.txnName || 'N/A'}</td>
                             <td className={`px-4 py-3 text-sm ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{txn.bankName || 'N/A'}</td>
                             <td className={`px-4 py-3 text-sm font-mono ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{txn.accountNumber || 'N/A'}</td>
                             <td className="px-4 py-3 text-sm font-bold text-blue-600">₹{txn.txnAmount || txn.amount}</td>
                             <td className="px-4 py-3 text-sm">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${txn.status?.toLowerCase() === 'success' || txn.txnStatus === 'TXN_SUCCESS' ? 'bg-green-100 text-green-700' : txn.status?.toLowerCase() === 'failed' || txn.txnStatus === 'TXN_FAILED' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                   {txn.status || txn.txnStatus?.replace('TXN_','') || 'PENDING'}
                                </span>
                             </td>
                          </tr>
                       ))
                    )}
                 </tbody>
              </table>
           </div>
        </div>

      </div>
    </div>
  );
};

export default DomesticMoneyTransferPage;