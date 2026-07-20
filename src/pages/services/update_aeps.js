const fs = require('fs');
const path = require('path');

const captureRDLogic = `  const captureRDService = async () => {
    return new Promise(async (resolve, reject) => {
      try {
        const ports = Array.from({length: 21}, (_, i) => 11100 + i);
        let devicePort = null;
        let isReady = false;
        
        for (const port of ports) {
          try {
            const res = await fetch(\`http://127.0.0.1:\${port}/\`, { method: 'RDSERVICE' });
            if (res.ok) {
              const text = await res.text();
              if (text.includes('RDService')) {
                devicePort = port;
                if (text.includes('status="READY"')) isReady = true;
                break;
              }
            }
          } catch (e) { }
        }

        if (!devicePort) return reject(new Error("No Biometric Device found. Please connect your device and ensure RD Service is running."));
        if (!isReady) return reject(new Error("Device is NOT READY. Please restart RD service."));

        const pidOptions = \`<PidOptions ver="1.0"><Opts fCount="1" fType="2" iCount="0" pCount="0" format="0" pidVer="2.0" timeout="20000" posh="UNKNOWN" env="P" /></PidOptions>\`;
        const captureRes = await fetch(\`http://127.0.0.1:\${devicePort}/rd/capture\`, {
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
            reject(new Error(match ? match[1] : "Biometric capture failed."));
          }
        } else {
          reject(new Error("Failed to capture biometric data."));
        }
      } catch (err) {
        reject(err);
      }
    });
  };`;

const aadhaarPayContent = `import React, { useState } from 'react';
import { 
  Fingerprint, Landmark, AlertCircle, RefreshCw, 
  CheckCircle, AlertTriangle, Smartphone, Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';

const AadhaarPayPage = () => {
  const [amount, setAmount] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  const BASE_URL = 'https://api.tharbnk.com';
  
  const [scannerStatus, setScannerStatus] = useState('DISCONNECTED'); 

  const quickBanks = [
    { id: 'sbi', name: 'SBI', logo: '🏦' }, 
    { id: 'ippb', name: 'IPPB', logo: '📮' },
    { id: 'indian', name: 'Indian', logo: '🇮🇳' },
    { id: 'pnb', name: 'PNB', logo: '💸' },
    { id: 'boi', name: 'BOI', logo: '⭐' },
  ];

${captureRDLogic}

  const handleScan = async () => {
    if(!amount || !selectedBank || !aadhaar || !mobile) {
      toast.error("Please fill all details");
      return;
    }
    if(aadhaar.length !== 12) return toast.error("Valid 12-digit Aadhaar number is required.");
    if(mobile.length !== 10) return toast.error("Valid 10-digit mobile number is required.");
    
    setScannerStatus('SCANNING');
    setLoading(true);
    
    try {
        const pidData = await captureRDService();
        setScannerStatus('SUCCESS');
        
        const res = await fetch(\`\${BASE_URL}/api/aeps2/aadhaarpay\`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': \`Bearer \${localStorage.getItem('token')}\`
            },
            body: JSON.stringify({
                deviceIMEI: "WEB_MAC_123",
                aepsData: {
                    bankName: selectedBank,
                    bankIin: selectedBank,
                    aadhaar: aadhaar,
                    mobile: mobile,
                    amount: amount,
                    pidData: pidData,
                    nationalBankIdentificationNumber: selectedBank
                }
            })
        });
        const data = await res.json();
        if(data.status || data.success) {
            toast.success("Aadhaar Pay Successful!");
            setAmount(''); setAadhaar(''); setMobile('');
        } else {
            toast.error("Transaction Failed: " + (data.message || "Unknown error"));
        }
    } catch (err) {
        console.error(err);
        toast.error(err.message || "Capture Failed");
    } finally {
        setLoading(false);
        setScannerStatus('READY');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white pb-12 pt-6 font-sans">
      <div className="max-w-6xl mx-auto px-4">
        
        <div className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-2 tracking-tight">Aadhaar Pay Premium</h1>
            <p className="text-gray-400 font-medium">Next-Generation Biometric Payment Gateway</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: INPUT FORM */}
          <div className="lg:col-span-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden group hover:border-white/20 transition-all duration-500">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10 group-hover:bg-blue-500/20 transition-all duration-500"></div>

            <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Landmark className="text-blue-400"/> Transaction Details</h2>

            {/* Quick Bank Select Icons */}
            <div className="flex gap-4 mb-8 overflow-x-auto pb-4 no-scrollbar">
              {quickBanks.map((bank) => (
                <div 
                  key={bank.id}
                  onClick={() => setSelectedBank(bank.id)}
                  className={\`flex flex-col items-center gap-3 min-w-[90px] cursor-pointer p-4 rounded-2xl border transition-all duration-300 \${
                    selectedBank === bank.id ? 'border-blue-500 bg-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'border-white/10 hover:bg-white/5 hover:-translate-y-1'
                  }\`}
                >
                  <div className="text-3xl drop-shadow-md">{bank.logo}</div>
                  <span className="text-xs font-bold text-gray-300 text-center leading-tight tracking-wider uppercase">{bank.name}</span>
                </div>
              ))}
            </div>

            {/* Form Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Bank IIN / Name</label>
                <div className="relative group/input">
                  <Landmark className="absolute left-4 top-3.5 text-gray-500 group-focus-within/input:text-blue-400 transition-colors" size={20} />
                  <input 
                    type="text" 
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    placeholder="Enter Bank ID/IIN" 
                    className="w-full pl-12 pr-4 py-3.5 bg-black/20 border border-white/10 rounded-xl focus:ring-2 ring-blue-500/50 outline-none text-sm font-semibold text-white transition-all placeholder-gray-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Aadhaar Number</label>
                <div className="relative group/input">
                  <Fingerprint className="absolute left-4 top-3.5 text-gray-500 group-focus-within/input:text-purple-400 transition-colors" size={20} />
                  <input 
                    type="text" 
                    value={aadhaar}
                    maxLength={12}
                    onChange={(e) => setAadhaar(e.target.value.replace(/\\D/g, ''))}
                    placeholder="12 Digit Aadhaar" 
                    className="w-full pl-12 pr-4 py-3.5 bg-black/20 border border-white/10 rounded-xl focus:ring-2 ring-purple-500/50 outline-none text-sm font-bold tracking-widest text-white transition-all placeholder-gray-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Mobile Number</label>
                <div className="relative group/input">
                  <Smartphone className="absolute left-4 top-3.5 text-gray-500 group-focus-within/input:text-blue-400 transition-colors" size={20} />
                  <input 
                    type="tel" 
                    value={mobile}
                    maxLength={10}
                    onChange={(e) => setMobile(e.target.value.replace(/\\D/g, ''))}
                    placeholder="10 Digit Mobile" 
                    className="w-full pl-12 pr-4 py-3.5 bg-black/20 border border-white/10 rounded-xl focus:ring-2 ring-blue-500/50 outline-none text-sm font-bold tracking-widest text-white transition-all placeholder-gray-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Amount (₹)</label>
                <div className="relative group/input">
                  <span className="absolute left-5 top-3.5 text-gray-500 font-bold text-lg group-focus-within/input:text-green-400 transition-colors">₹</span>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00" 
                    className="w-full pl-10 pr-4 py-3.5 bg-black/20 border border-white/10 rounded-xl focus:ring-2 ring-green-500/50 outline-none text-lg font-bold text-white transition-all placeholder-gray-600"
                  />
                </div>
              </div>

            </div>

            {/* Quick Amount Chips */}
            <div className="flex gap-3 mt-6 flex-wrap">
              {[500, 1000, 2000, 5000].map((amt) => (
                <button 
                  key={amt}
                  onClick={() => setAmount(amt)}
                  className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-xs font-bold hover:bg-white/10 hover:text-white hover:border-white/20 transition-all active:scale-95"
                >
                  ₹{amt}
                </button>
              ))}
            </div>

          </div>

          {/* RIGHT: BIOMETRIC SCANNER UI */}
          <div className="lg:col-span-4 bg-gradient-to-b from-blue-600/20 to-purple-900/20 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden group">
             <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/30 rounded-full blur-3xl"></div>
             
             {/* Status Indicator */}
             <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/30 px-3 py-1.5 rounded-full border border-white/5">
                <div className={\`w-2 h-2 rounded-full \${scannerStatus === 'SUCCESS' ? 'bg-green-400 shadow-[0_0_8px_#4ade80]' : 'bg-red-400 shadow-[0_0_8px_#f87171]'}\`}></div>
                <span className="text-[10px] font-bold text-gray-300 tracking-wider uppercase">
                   {scannerStatus === 'SUCCESS' ? 'Device Ready' : 'Disconnected'}
                </span>
             </div>

             {/* Central Icon */}
             <div className="relative mb-10 mt-8">
                {scannerStatus === 'SCANNING' ? (
                   <div className="relative">
                      <Fingerprint size={90} className="text-blue-400 animate-pulse" />
                      <div className="absolute inset-0 border-4 border-blue-400/30 rounded-3xl animate-ping"></div>
                      <div className="absolute top-0 left-0 w-full h-1 bg-blue-400 animate-[scan_2s_ease-in-out_infinite] shadow-[0_0_10px_#60a5fa]"></div>
                   </div>
                ) : (
                   <div className="relative p-6 bg-white/5 rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
                      <Fingerprint size={70} className="text-gray-400 group-hover:text-white transition-colors duration-500" />
                   </div>
                )}
             </div>
             
             <button 
               onClick={handleScan}
               disabled={loading}
               className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white font-bold py-4 px-8 rounded-2xl shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all active:scale-[0.98] flex items-center justify-center gap-3 overflow-hidden relative"
             >
                {loading ? (
                    <>
                        <Loader2 className="animate-spin" size={22} />
                        <span className="tracking-widest">AUTHENTICATING</span>
                    </>
                ) : (
                    <>
                        <Fingerprint size={22} />
                        <span className="tracking-widest">SCAN FINGER</span>
                    </>
                )}
             </button>

             <button className="mt-8 text-gray-500 hover:text-white transition flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                <RefreshCw size={14} /> Restart Service
             </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AadhaarPayPage;
`;

const aepsContent = `import React, { useState, useEffect } from 'react';
import { Fingerprint, CreditCard, Search, Loader2, CheckCircle, AlertCircle, ShieldCheck, Landmark } from 'lucide-react';
import toast from 'react-hot-toast';

const Aeps = () => {
  const BASE_URL = 'https://api.tharbnk.com';

  const [activeTab, setActiveTab] = useState('WITHDRAW'); 
  const [step, setStep] = useState('INPUT'); 
  
  const [bankList, setBankList] = useState([]);
  const [loadingBanks, setLoadingBanks] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
     bankIin: '', bankName: '', aadhaar: '', mobile: '', amount: ''
  });
  
  const [txnDetails, setTxnDetails] = useState(null);

  useEffect(() => { fetchBankList(); }, []);

  const fetchBankList = async () => {
    setLoadingBanks(true);
    try {
      const response = await fetch(\`\${BASE_URL}/api/aeps2/bank-list\`, {
        headers: { 'Authorization': \`Bearer \${localStorage.getItem('token')}\` }
      });
      const data = await response.json();
      if (data.status && data.data) {
         setBankList(data.data);
      }
    } catch (error) {
      console.error("Error fetching banks:", error);
    } finally {
      setLoadingBanks(false);
    }
  };

${captureRDLogic}

  const handleCaptureAndProcess = async () => {
     if (!formData.bankIin) return toast.error("Please select a bank");
     if (formData.aadhaar.length !== 12) return toast.error("Please enter valid 12-digit Aadhaar");
     if (formData.mobile.length !== 10) return toast.error("Please enter valid 10-digit Mobile");
     if (activeTab === 'WITHDRAW' && (!formData.amount || formData.amount < 100)) return toast.error("Minimum withdrawal is ₹100");

     setStep('CAPTURING');
     try {
         const pidData = await captureRDService();
         processTransaction(pidData);
     } catch(err) {
         toast.error(err.message || "Biometric Capture Failed");
         setStep('INPUT');
     }
  };

  const processTransaction = async (pidData) => {
     setStep('PROCESSING');
     const endpoint = activeTab === 'WITHDRAW' ? '/api/aeps2/withdraw' : '/api/aeps2/balance';
     const payload = {
       deviceIMEI: "WEB_BROWSER_MAC",
       aepsData: {
          bankName: formData.bankName,
          bankIin: formData.bankIin,
          aadhaar: formData.aadhaar,
          mobile: formData.mobile,
          amount: activeTab === 'WITHDRAW' ? formData.amount : "0",
          pidData: pidData,
          nationalBankIdentificationNumber: formData.bankIin
       }
     };

     try {
       const response = await fetch(\`\${BASE_URL}\${endpoint}\`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': \`Bearer \${localStorage.getItem('token')}\` },
          body: JSON.stringify(payload)
       });
       const data = await response.json();
       
       if (data.status === true || data.status === 'SUCCESS' || data.responseCode === 1) {
          setTxnDetails({
             txnId: data.data?.clientrefno || data.transactionId || 'N/A',
             balance: data.data?.balanceamount || '0.00',
             message: data.message || "Transaction Successful",
             amount: formData.amount
          });
          setStep('SUCCESS');
       } else {
          setTxnDetails({ message: data.message || "Transaction failed at bank server." });
          setStep('FAILED');
       }
     } catch (err) {
       setTxnDetails({ message: "Network Error" });
       setStep('FAILED');
     }
  };

  if (step === 'CAPTURING') {
    return (
      <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center p-4 font-sans">
         <div className="bg-white/5 backdrop-blur-xl p-12 rounded-3xl text-center border border-white/10 shadow-[0_0_50px_rgba(139,92,246,0.15)] relative overflow-hidden max-w-md w-full">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse"></div>
            <div className="relative inline-block mb-8">
                <Fingerprint size={100} className="text-purple-400 animate-pulse" />
                <div className="absolute inset-0 border-4 border-purple-400/30 rounded-3xl animate-ping"></div>
                <div className="absolute top-0 left-0 w-full h-2 bg-purple-400 animate-[scan_1.5s_ease-in-out_infinite] shadow-[0_0_15px_#a855f7]"></div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 tracking-wide">Scanning Biometrics</h3>
            <p className="text-gray-400 text-sm font-medium leading-relaxed">Please ask customer to place finger firmly on the scanner device.</p>
         </div>
      </div>
    );
  }

  if (step === 'PROCESSING') {
    return (
      <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center p-4 font-sans text-center">
         <div className="relative mb-8">
            <div className="w-24 h-24 border-4 border-white/10 border-t-purple-500 rounded-full animate-spin"></div>
            <ShieldCheck size={32} className="text-purple-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
         </div>
         <h3 className="text-2xl font-bold text-white mb-3 tracking-wide">Processing Securely</h3>
         <p className="text-gray-400 text-sm font-medium mb-4">Connecting to {formData.bankName} through NPCI Gateway...</p>
         <span className="px-4 py-1.5 rounded-full bg-red-500/10 text-red-400 text-xs font-bold border border-red-500/20 tracking-widest uppercase">DO NOT PRESS BACK</span>
      </div>
    );
  }

  if (step === 'SUCCESS' || step === 'FAILED') {
    const isSuccess = step === 'SUCCESS';
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-4 font-sans">
        <div className="bg-white/5 backdrop-blur-xl w-full max-w-md rounded-3xl shadow-2xl p-10 text-center border border-white/10 relative overflow-hidden">
           <div className={\`absolute top-0 left-0 w-full h-2 \${isSuccess ? 'bg-green-500' : 'bg-red-500'}\`}></div>
           
           <div className={\`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 \${isSuccess ? 'bg-green-500/20 text-green-400 shadow-[0_0_30px_rgba(74,222,128,0.3)]' : 'bg-red-500/20 text-red-400 shadow-[0_0_30px_rgba(248,113,113,0.3)]'}\`}>
              {isSuccess ? <CheckCircle size={50} /> : <AlertCircle size={50} />}
           </div>
           
           <h2 className="text-3xl font-extrabold text-white mb-3 tracking-tight">
             {isSuccess ? (activeTab === 'WITHDRAW' ? 'Withdrawal Success' : 'Balance Checked') : 'Transaction Failed'}
           </h2>
           <p className="text-sm font-medium text-gray-400 mb-8 px-4 leading-relaxed">{txnDetails?.message}</p>
           
           {isSuccess && (
             <div className="bg-black/20 rounded-2xl p-6 border border-white/5 mb-10 text-left space-y-4">
                <div className="flex justify-between items-center"><span className="text-gray-500 text-xs font-bold uppercase tracking-wider">Bank</span><span className="font-bold text-gray-200 text-sm">{formData.bankName}</span></div>
                <div className="flex justify-between items-center"><span className="text-gray-500 text-xs font-bold uppercase tracking-wider">Aadhaar</span><span className="font-bold font-mono text-gray-200 text-sm">XXXX XXXX {formData.aadhaar.slice(-4)}</span></div>
                <div className="flex justify-between items-center border-b border-white/10 pb-4"><span className="text-gray-500 text-xs font-bold uppercase tracking-wider">Txn Ref</span><span className="font-bold font-mono text-gray-200 text-sm">{txnDetails?.txnId}</span></div>
                
                {activeTab === 'WITHDRAW' && (
                   <div className="flex justify-between items-center pt-2">
                      <span className="text-gray-400 font-bold tracking-wide">Withdrawn</span>
                      <span className="text-2xl font-black text-green-400">₹{txnDetails?.amount}</span>
                   </div>
                )}
                
                <div className="flex justify-between items-center pt-1">
                   <span className="text-gray-400 font-bold tracking-wide">Avail. Balance</span>
                   <span className="text-xl font-bold text-blue-400">₹{txnDetails?.balance}</span>
                </div>
             </div>
           )}
           
           <button 
             onClick={() => { setStep('INPUT'); setFormData({...formData, amount: '', aadhaar: ''}); setTxnDetails(null); }} 
             className={\`\${isSuccess ? 'bg-green-500 hover:bg-green-400 shadow-[0_0_20px_rgba(74,222,128,0.3)]' : 'bg-red-500 hover:bg-red-400 shadow-[0_0_20px_rgba(248,113,113,0.3)]'} w-full text-white font-bold px-8 py-4 rounded-xl transition-all active:scale-[0.98] tracking-widest uppercase\`}
           >
             {isSuccess ? 'Done' : 'Try Again'}
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] font-sans pb-16 pt-8">
      <div className="max-w-4xl mx-auto px-4">
        
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-2 tracking-tight">AePS Premium</h1>
          <p className="text-gray-400 font-medium tracking-wide">Aadhaar Enabled Payment System</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/10 relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

          {/* Tab Navigation  */}
          <div className="flex border-b border-white/10 bg-black/20 p-2 gap-2">
            <button 
              onClick={() => { setActiveTab('WITHDRAW'); setFormData({...formData, amount: ''}); }}
              className={\`flex-1 py-4 text-sm font-bold rounded-xl transition-all \${activeTab === 'WITHDRAW' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'}\`}
            >
              Cash Withdrawal
            </button>
            <button 
              onClick={() => setActiveTab('BALANCE')}
               className={\`flex-1 py-4 text-sm font-bold rounded-xl transition-all \${activeTab === 'BALANCE' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'}\`}
            >
              Balance Enquiry
            </button>
          </div>

          <div className="p-10">
             <div className="space-y-8">
                
                {/* Bank Selection */}
                <div className="space-y-2">
                  <div className="flex justify-between items-end mb-1">
                     <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Customer Bank</label>
                     {loadingBanks && <Loader2 size={14} className="animate-spin text-purple-400" />}
                  </div>
                  <div className="relative group">
                     <Landmark className="absolute left-4 top-4 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={20} />
                     <select 
                        value={formData.bankIin}
                        onChange={(e) => {
                            const iin = e.target.value;
                            const bank = bankList.find(b => b.iinno === iin || b.iin === iin);
                            setFormData({ ...formData, bankIin: iin, bankName: bank ? bank.bankName : '' });
                        }}
                        className="w-full pl-12 pr-10 py-4 bg-black/20 border border-white/10 rounded-2xl focus:bg-white/5 focus:ring-2 ring-purple-500/50 outline-none font-bold text-white transition-all appearance-none cursor-pointer"
                      >
                          <option value="" className="bg-gray-900 text-gray-400">-- Select Bank --</option>
                          {bankList.map((bank, idx) => (
                             <option key={idx} value={bank.iinno || bank.iin} className="bg-gray-900 text-white">{bank.bankName}</option>
                          ))}
                      </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Aadhaar Number</label>
                      <div className="relative group">
                          <CreditCard className="absolute left-4 top-4 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={20} />
                          <input 
                            type="text" 
                            maxLength={12}
                            value={formData.aadhaar}
                            onChange={(e) => setFormData({...formData, aadhaar: e.target.value.replace(/\\D/g, '')})}
                            placeholder="12 Digit UID" 
                            className="w-full pl-12 pr-4 py-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:bg-white/5 focus:ring-2 ring-purple-500/50 font-bold tracking-widest text-white transition-all placeholder-gray-600" 
                          />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Customer Mobile</label>
                      <div className="relative group">
                          <Search className="absolute left-4 top-4 text-gray-500 group-focus-within:text-purple-400 transition-colors" size={20} />
                          <input 
                            type="tel" 
                            maxLength={10}
                            value={formData.mobile}
                            onChange={(e) => setFormData({...formData, mobile: e.target.value.replace(/\\D/g, '')})}
                            placeholder="10 Digit Mobile" 
                            className="w-full pl-12 pr-4 py-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:bg-white/5 focus:ring-2 ring-purple-500/50 font-bold tracking-widest text-white transition-all placeholder-gray-600" 
                          />
                      </div>
                    </div>
                </div>

                {activeTab === 'WITHDRAW' && (
                    <div className="animate-fade-in space-y-2">
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Withdrawal Amount</label>
                      <div className="relative group">
                         <span className="absolute left-5 top-4 font-bold text-gray-500 text-lg group-focus-within:text-green-400 transition-colors">₹</span>
                         <input 
                           type="number" 
                           value={formData.amount}
                           onChange={(e) => setFormData({...formData, amount: e.target.value})}
                           placeholder="0.00" 
                           className="w-full pl-12 pr-4 py-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:bg-white/5 focus:ring-2 ring-green-500/50 font-bold text-xl text-white transition-all placeholder-gray-600" 
                         />
                      </div>
                    </div>
                )}

                <button 
                  onClick={handleCaptureAndProcess}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-5 rounded-2xl transition-all flex justify-center items-center gap-3 shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] mt-6 active:scale-[0.98] tracking-widest uppercase"
                >
                  <Fingerprint size={24} />
                  {activeTab === 'WITHDRAW' ? 'Capture & Withdraw' : 'Capture & Check Balance'}
                </button>
             </div>
          </div>
        </div>
        
        <div className="mt-8 flex items-center justify-center gap-3 text-xs text-gray-500 font-bold tracking-widest uppercase">
           <ShieldCheck size={16} className="text-green-500" />
           <span>Secure 256-bit Encryption • NPCI Approved</span>
        </div>
      </div>
    </div>
  );
};

export default Aeps;
`;

fs.writeFileSync(path.join(__dirname, 'AadharPay.jsx'), aadhaarPayContent);
fs.writeFileSync(path.join(__dirname, 'Aeps.jsx'), aepsContent);

console.log("Updated both files successfully.");
