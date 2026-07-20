import React, { useState, useEffect } from 'react';
import { 
  Fingerprint, Wallet, FileText, Landmark, 
  AlertCircle, RefreshCw, 
  CheckCircle, AlertTriangle, Printer
} from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '../../services/apiService';
import { useAuth } from '../../context/AuthContext';

const AepsPage = () => {
  const { user } = useAuth();

  const [provider, setProvider] = useState('AEPS1'); // AEPS1 (InstantPay) or AEPS2
  const [activeTab, setActiveTab] = useState('withdraw'); // withdraw, balance, mini, deposit
  
  const [step, setStep] = useState('INPUT'); // INPUT, CAPTURING_LOGIN, PROCESSING_LOGIN, CAPTURING_TXN, PROCESSING_TXN, RECEIPT
  
  const [banks, setBanks] = useState([]);
  const [selectedBank, setSelectedBank] = useState('');
  
  const [amount, setAmount] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [mobile, setMobile] = useState('');
  const [agentAadhaar, setAgentAadhaar] = useState('');
  const [agentMobile, setAgentMobile] = useState('');
  
  const [receiptData, setReceiptData] = useState(null);
  const [wadh, setWadh] = useState('');
  
  const [authType, setAuthType] = useState('fingerprint'); // fingerprint, iris, face
  const [device, setDevice] = useState('Mantra MFS100');
  
  const tabs = [
    { id: 'withdraw', label: 'Withdraw', icon: Wallet },
    { id: 'balance', label: 'Balance Enquiry', icon: Landmark },
    { id: 'mini', label: 'Mini Statement', icon: FileText },
    { id: 'deposit', label: 'Cash Deposit', icon: Landmark },
  ];

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await apiService.get('/api/user/profile');
        if (response.success && response.data) {
          const profile = response.data;
          setAgentMobile(profile.mobile || profile.phone || '');
          setAgentAadhaar(profile.aadhaarNumber || profile.aadhaar || '');
        } else if (user) {
          setAgentMobile(user.mobile || user.phone || '');
        }
      } catch (error) {
        if (user) {
          setAgentMobile(user.mobile || user.phone || '');
        }
      }
    };
    fetchProfile();
  }, [user]);

  useEffect(() => {
    if (provider === 'AEPS1') {
      fetchBanks();
      checkDailyLogin();
    }
  }, [provider]);

  const fetchBanks = async () => {
    const fallbackBanks = [
      { iinno: '607152', bankName: 'State Bank of India' },
      { iinno: '607153', bankName: 'Punjab National Bank' },
      { iinno: '607161', bankName: 'Bank of Baroda' },
      { iinno: '607156', bankName: 'Bank of India' },
      { iinno: '607094', bankName: 'HDFC Bank' },
      { iinno: '508534', bankName: 'ICICI Bank' },
      { iinno: '607095', bankName: 'Axis Bank' },
      { iinno: '607065', bankName: 'Kotak Mahindra Bank' },
      { iinno: '607155', bankName: 'Union Bank of India' },
      { iinno: '607234', bankName: 'Canara Bank' },
      { iinno: '607105', bankName: 'Central Bank of India' },
      { iinno: '607062', bankName: 'Indian Bank' },
      { iinno: '607158', bankName: 'Indian Overseas Bank' },
      { iinno: '607111', bankName: 'UCO Bank' },
      { iinno: '607119', bankName: 'Bank of Maharashtra' },
      { iinno: '607270', bankName: 'IDBI Bank' },
      { iinno: '607100', bankName: 'Yes Bank' },
      { iinno: '607162', bankName: 'IndusInd Bank' },
      { iinno: '607189', bankName: 'Federal Bank' },
      { iinno: '607396', bankName: 'South Indian Bank' },
      { iinno: '608117', bankName: 'Airtel Payments Bank' },
      { iinno: '608001', bankName: 'India Post Payments Bank' },
      { iinno: '607996', bankName: 'Fino Payments Bank' },
      { iinno: '608110', bankName: 'Paytm Payments Bank' },
      { iinno: '606013', bankName: 'Jio Payments Bank' }
    ].sort((a, b) => a.bankName.localeCompare(b.bankName));

    try {
      const data = await apiService.get('/api/aeps1/banks');
      if (data && data.statuscode === 'TXN' && data.data && Array.isArray(data.data) && data.data.length > 0) {
        setBanks(data.data);
      } else {
        setBanks(fallbackBanks);
      }
    } catch (err) {
      console.error("Failed to fetch banks from API", err);
      setBanks(fallbackBanks);
    } finally {
      // banks loading done
    }
  };

  const checkDailyLogin = async () => {
    try {
      const data = await apiService.post('/api/aeps1/aeps/outlet-login-status', { serviceType: 'AEPS' });
      if (data.actcode === 'LOGINREQUIRED') {
        toast.error("Daily Outlet Login Required!");
        setWadh(data.wadh || '');
        setStep('LOGIN_REQUIRED'); 
      } else if (data.actcode === 'LOGGEDIN' || data.statuscode === 'TXN') {
        toast.success("AEPS is ready for transactions");
        setStep('INPUT');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const captureRDService = async () => {
    return new Promise(async (resolve, reject) => {
      try {
        const ports = Array.from({length: 21}, (_, i) => 11100 + i);
        let devicePort = null;
        let deviceProtocol = 'http';
        
        // Discover RD Service
        let isReady = false;
        
        // Helper function to check a specific protocol and port
        const checkPort = async (protocol, port) => {
          try {
            const res = await fetch(`${protocol}://127.0.0.1:${port}/`, { method: 'RDSERVICE' });
            if (res.ok) {
              const text = await res.text();
              if (text.includes('RDService')) {
                return { found: true, isReady: text.includes('status="READY"') };
              }
            }
          } catch (e) {
            // port not active or blocked
          }
          return { found: false, isReady: false };
        };

        for (const port of ports) {
          // Try HTTP first
          let status = await checkPort('http', port);
          if (status.found) {
            devicePort = port;
            deviceProtocol = 'http';
            isReady = status.isReady;
            break;
          }
          // Try HTTPS (to avoid mixed content issues if web is hosted on HTTPS)
          status = await checkPort('https', port);
          if (status.found) {
            devicePort = port;
            deviceProtocol = 'https';
            isReady = status.isReady;
            break;
          }
        }

        if (!devicePort) {
          return reject(new Error("No Biometric Device found. Please connect your device and ensure RD Service is running."));
        }
        
        if (!isReady) {
          return reject(new Error("Device is NOT READY. Please CLOSE the 'Mantra Test Application' or any other app using the scanner, then unplug and re-plug your device."));
        }

        // Capture Biometric
        let pidOptions = '';
        if (authType === 'face') {
            pidOptions = `<PidOptions ver="1.0" env="P"><Opts fCount="0" fType="2" iCount="1" iType="1" nmPoints="0" pCount="1" pType="3" format="0" pidVer="2.0" timeout="20000" posh="UNKNOWN" ${wadh ? `wadh="${wadh}"` : ''}/></PidOptions>`;
        } else if (authType === 'iris') {
            pidOptions = `<PidOptions ver="1.0"><Opts fCount="0" fType="0" iCount="1" iType="0" pCount="0" pType="0" format="0" pidVer="2.0" timeout="20000" env="P" ${wadh ? `wadh="${wadh}"` : ''}/></PidOptions>`;
        } else {
            pidOptions = `<PidOptions ver="1.0"><Opts fCount="1" fType="2" iCount="0" pCount="0" format="0" pidVer="2.0" timeout="20000" posh="UNKNOWN" env="P" ${wadh ? `wadh="${wadh}"` : ''}/></PidOptions>`;
        }
        
        const captureRes = await fetch(`${deviceProtocol}://127.0.0.1:${devicePort}/rd/capture`, {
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
            reject(new Error(errInfo.includes("PidOptions") ? "Invalid Device Configuration or Device Not Ready. Please restart RD service." : errInfo));
          }
        } else {
          reject(new Error("Failed to capture biometric data."));
        }
      } catch (err) {
        reject(err);
      }
    });
  };

  const getLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported by your browser"));
      } else {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve({
              latitude: position.coords.latitude.toString(),
              longitude: position.coords.longitude.toString()
            });
          },
          (error) => {
            reject(new Error("Please allow location access to proceed with AEPS"));
          }
        );
      }
    });
  };

  const handleTransaction = async (pidData) => {
    try {
      setStep('PROCESSING_TXN');
      
      const bank = banks.find(b => (b.iinno || b.iin) === selectedBank || (b.bankName || b.bank || b.name) === selectedBank);
      const bankName = bank ? (bank.bankName || bank.bank || bank.name) : selectedBank;
      const bankIin = bank ? (bank.iinno || bank.iin) : selectedBank;

      let location = null;
      try {
        location = await getLocation();
      } catch (locErr) {
        toast.error(locErr.message);
        setStep('INPUT');
        return;
      }

      let endpoint = '';
      if (activeTab === 'withdraw') endpoint = '/api/aeps1/cw';
      if (activeTab === 'balance') endpoint = '/api/aeps1/be';
      if (activeTab === 'mini') endpoint = '/api/aeps1/ms';
      if (activeTab === 'deposit') endpoint = '/api/aeps1/cd';

      const payload = {
        mobile,
        bankIin,
        bankName,
        aadhaar,
        amount: activeTab === 'withdraw' || activeTab === 'deposit' ? amount : "0",
        latitude: location.latitude,
        longitude: location.longitude,
        captureType: authType === 'fingerprint' ? 'FINGER' : authType.toUpperCase(),
        biometricData: {
          encryptedAadhaar: aadhaar,
          pidData: pidData
        }
      };

      const data = await apiService.post(endpoint, { aepsData: payload, mpin: '0000' }); // Backend expects mpin, pass default if not collected on web
      
      setReceiptData({
        ...data,
        reqType: activeTab,
        amount: payload.amount,
        bankName,
        aadhaar: `XXXXXXXX${aadhaar.slice(-4)}`
      });
      setStep('RECEIPT');

    } catch (err) {
      console.error(err);
      toast.error(err.message || "Transaction Failed");
      setStep('INPUT');
    }
  };

  const handleDailyLogin = async (pidData) => {
    try {
      setStep('PROCESSING_LOGIN');
      
      let location = null;
      try {
        location = await getLocation();
      } catch (locErr) {
        toast.error(locErr.message);
        setStep('LOGIN_REQUIRED');
        return;
      }

      const payload = {
        aadhaar: agentAadhaar,
        mobile: agentMobile,
        latitude: location.latitude,
        longitude: location.longitude,
        captureType: authType === 'fingerprint' ? 'FINGER' : authType.toUpperCase(),
        pidData
      };
      
      const data = await apiService.post('/api/aeps1/aeps/outlet-login', payload);
      if (data.statuscode === 'TXN') {
         toast.success("Daily Login Successful!");
         setStep('INPUT');
      } else {
         toast.error(data.status || "Daily login failed");
         setStep('LOGIN_REQUIRED');
      }
    } catch(err) {
       console.error(err);
       toast.error(err.message || "Login failed");
       setStep('LOGIN_REQUIRED');
    }
  };

  const handleScanFinger = async () => {
    if (provider !== 'AEPS1') return toast.error("AEPS 2 is under development");
    
    if (step === 'LOGIN_REQUIRED') {
        if (!agentAadhaar || agentAadhaar.length !== 12) return toast.error("Valid 12-digit Aadhaar required for Agent");
        if (!agentMobile || agentMobile.length !== 10) return toast.error("Valid 10-digit Mobile required for Agent");
        try {
            setStep('CAPTURING_LOGIN');
            const pidData = await captureRDService();
            return handleDailyLogin(pidData);
        } catch (err) {
            toast.error(err.message || "Failed to capture");
            setStep('LOGIN_REQUIRED');
            return;
        }
    }
    if (!selectedBank) return toast.error("Select Bank");
    if (aadhaar.length !== 12) return toast.error("Valid Aadhaar required");
    if (mobile.length !== 10) return toast.error("Valid Mobile required");
    if ((activeTab === 'withdraw' || activeTab === 'deposit') && !amount) return toast.error("Amount required");

    try {
        setStep('CAPTURING_TXN');
        const pidData = await captureRDService();
        handleTransaction(pidData);
    } catch (err) {
        toast.error(err.message || "Failed to capture");
        setStep('INPUT');
    }
  };

  const resetForm = () => {
    setAadhaar('');
    setMobile('');
    setAmount('');
    setReceiptData(null);
    setStep('INPUT');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        
        {/* TOP CHANNELS (Provider Selection) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div 
            onClick={() => { setProvider('AEPS1'); resetForm(); }}
            className={`border rounded-xl p-4 flex flex-col gap-2 cursor-pointer transition-all ${
              provider === 'AEPS1' ? 'bg-blue-50 border-blue-600 shadow-sm' : 'bg-white border-gray-200 hover:bg-gray-50'
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-gray-800">AEPS 1</span>
              {provider === 'AEPS1' && <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">ACTIVE</span>}
            </div>
            <div className="flex items-center gap-1 text-green-600">
              <CheckCircle size={14} />
              <span className="text-xs font-semibold">Connected</span>
            </div>
          </div>

          <div 
            onClick={() => toast("AEPS 2 is coming soon")}
            className={`border rounded-xl p-4 flex flex-col gap-2 cursor-pointer transition-all bg-gray-50 border-gray-200 opacity-60`}
          >
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-gray-500">AEPS 2</span>
              <span className="bg-gray-300 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded">INACTIVE</span>
            </div>
            <div className="flex items-center gap-1 text-orange-600">
              <AlertCircle size={14} />
              <span className="text-xs font-semibold">Registration Pending</span>
            </div>
          </div>
        </div>

        {step === 'RECEIPT' && receiptData ? (
          <div className="bg-white max-w-lg mx-auto rounded-xl shadow-sm border border-gray-200 p-8">
             <div className="text-center mb-6">
               <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${receiptData.statuscode === 'TXN' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                  {receiptData.statuscode === 'TXN' ? <CheckCircle size={32} /> : <AlertTriangle size={32} />}
               </div>
               <h2 className="text-2xl font-bold text-gray-800">
                  {receiptData.statuscode === 'TXN' ? 'Transaction Successful' : 'Transaction Failed'}
               </h2>
               <p className="text-gray-500 text-sm mt-1">{receiptData.status || receiptData.message}</p>
             </div>

             <div className="space-y-3 border-y py-4 my-4 text-sm">
                <div className="flex justify-between">
                   <span className="text-gray-500 font-medium">Type</span>
                   <span className="text-gray-800 font-bold uppercase">{activeTab}</span>
                </div>
                {receiptData.amount !== "0" && receiptData.amount && (
                  <div className="flex justify-between">
                     <span className="text-gray-500 font-medium">Amount</span>
                     <span className="text-gray-800 font-bold">₹ {receiptData.amount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                   <span className="text-gray-500 font-medium">Bank</span>
                   <span className="text-gray-800 font-bold">{receiptData.bankName}</span>
                </div>
                <div className="flex justify-between">
                   <span className="text-gray-500 font-medium">Aadhaar</span>
                   <span className="text-gray-800 font-bold">{receiptData.aadhaar}</span>
                </div>
                {receiptData.data?.bankAccountBalance && (
                  <div className="flex justify-between">
                     <span className="text-gray-500 font-medium">Account Balance</span>
                     <span className="text-gray-800 font-bold">₹ {receiptData.data.bankAccountBalance}</span>
                  </div>
                )}
                <div className="flex justify-between">
                   <span className="text-gray-500 font-medium">Ref ID / UTR</span>
                   <span className="text-gray-800 font-bold">{receiptData.ipay_uuid || receiptData.data?.rrn || 'N/A'}</span>
                </div>
             </div>

             <div className="flex gap-4 mt-6">
                <button onClick={() => window.print()} className="flex-1 border border-blue-600 text-blue-600 font-bold py-3 rounded-lg flex justify-center items-center gap-2 hover:bg-blue-50 transition">
                   <Printer size={18} /> Print
                </button>
                <button onClick={resetForm} className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition">
                   New Transaction
                </button>
             </div>
          </div>
        ) : step === 'LOGIN_REQUIRED' || step === 'CAPTURING_LOGIN' || step === 'PROCESSING_LOGIN' ? (
          <div className="bg-white max-w-lg mx-auto rounded-xl shadow-sm border border-gray-200 p-8 text-center">
             <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Fingerprint size={40} />
             </div>
             <h2 className="text-2xl font-bold text-gray-800 mb-2">Agent Daily Login</h2>
             <p className="text-gray-500 text-sm mb-8">You must complete biometric authentication once daily before processing AEPS transactions for customers.</p>
             
             {step === 'CAPTURING_LOGIN' ? (
                <div className="animate-pulse">
                  <Fingerprint size={60} className="text-blue-500 mx-auto mb-4" />
                  <p className="font-bold text-gray-800">Please Complete Authentication</p>
                </div>
             ) : step === 'PROCESSING_LOGIN' ? (
                <div>
                  <RefreshCw size={50} className="text-blue-600 animate-spin mx-auto mb-4" />
                  <p className="font-bold text-gray-800">Verifying Identity...</p>
                </div>
             ) : (
                <div className="space-y-4">

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1 text-left">Auth Type</label>
                    <select 
                      value={authType} 
                      onChange={(e) => { 
                        setAuthType(e.target.value); 
                        setDevice(e.target.value === 'fingerprint' ? 'Mantra MFS100' : e.target.value === 'iris' ? 'Mantra MIS100' : 'Face Auth'); 
                      }} 
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 ring-blue-100 outline-none text-sm font-semibold cursor-pointer appearance-none text-center"
                    >
                       <option value="fingerprint">Fingerprint</option>
                       <option value="iris">Iris</option>
                       <option value="face">Face</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1 text-left">Select Device</label>
                    <select 
                      value={device} 
                      onChange={(e) => setDevice(e.target.value)} 
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 ring-blue-100 outline-none text-sm font-semibold cursor-pointer appearance-none text-center"
                    >
                      {authType === 'fingerprint' && (
                        <>
                          <option>Mantra MFS100</option>
                          <option>Mantra MFS110 L1 Device</option>
                          <option>Morpho L1 (Idemia)</option>
                          <option>Morpho Legacy</option>
                          <option>StarTek L1 Device</option>
                          <option>AraTek Device</option>
                          <option>Evolute Device</option>
                          <option>Precision PB510</option>
                          <option>SecuGen Device</option>
                        </>
                      )}
                      {authType === 'iris' && (
                        <>
                          <option>Mantra MIS100</option>
                          <option>IriShield</option>
                        </>
                      )}
                      {authType === 'face' && (
                        <option>Face Auth</option>
                      )}
                    </select>
                  </div>

                  <button 
                    onClick={handleScanFinger}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex justify-center items-center gap-2 shadow-lg shadow-blue-200 transition-transform active:scale-95 mt-4"
                  >
                    <Fingerprint size={20} />
                    Authenticate Now
                  </button>
                </div>
             )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* LEFT: INPUT FORM */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1 flex overflow-x-auto no-scrollbar">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold whitespace-nowrap transition-all ${
                      activeTab === tab.id 
                        ? 'bg-blue-50 text-blue-700 border border-blue-100 shadow-sm' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <tab.icon size={18} />
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Select Bank</label>
                    <div className="relative">
                      <Landmark className="absolute left-3 top-3 text-gray-400" size={18} />
                      <select 
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 ring-blue-100 outline-none text-sm font-semibold cursor-pointer appearance-none"
                      >
                         <option value="">Search / Select Bank</option>
                         {banks.map((b, i) => (
                           <option key={i} value={b.iinno || b.iin || b.bankName || b.bank || b.name}>{b.bankName || b.bank || b.name}</option>
                         ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Aadhaar Number / VID</label>
                    <div className="relative">
                      <Fingerprint className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input 
                        type="text" 
                        maxLength="12"
                        value={aadhaar}
                        onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
                        placeholder="Enter Aadhaar Number" 
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 ring-blue-100 outline-none text-sm font-semibold tracking-widest"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Customer Mobile</label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-gray-400 text-xs">🇮🇳</span>
                      <input 
                        type="tel" 
                        maxLength="10"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                        placeholder="Enter 10 Digit Mobile" 
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 ring-blue-100 outline-none text-sm font-semibold tracking-widest"
                      />
                    </div>
                  </div>

                  {(activeTab === 'withdraw' || activeTab === 'deposit') && (
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 uppercase">Amount</label>
                      <div className="relative">
                        <span className="absolute left-3 top-3 text-gray-500 font-bold">₹</span>
                        <input 
                          type="number" 
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          placeholder="Enter Amount" 
                          className="w-full pl-8 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 ring-blue-100 outline-none text-sm font-bold text-gray-800"
                        />
                      </div>
                    </div>
                  )}

                </div>

                {(activeTab === 'withdraw' || activeTab === 'deposit') && (
                  <div className="flex gap-2 mb-6 flex-wrap">
                    {[500, 1000, 2000, 3000, 5000].map((amt) => (
                      <button 
                        key={amt}
                        onClick={() => setAmount(amt)}
                        className="px-3 py-1.5 rounded bg-gray-100 text-gray-600 text-xs font-bold hover:bg-gray-200 transition"
                      >
                        ₹{amt}
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-3 border-t pt-4">
                  <input type="checkbox" className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500" />
                  <p className="text-xs text-gray-500">
                    I Accept the <span className="text-blue-600 font-bold underline cursor-pointer">Aadhaar Consent</span>
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT: BIOMETRIC SCANNER UI */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-center justify-center min-h-[300px]">
               {step.includes('CAPTURING') ? (
                  <div className="text-center">
                    <Fingerprint size={80} className="text-blue-500 animate-pulse mb-4 mx-auto" />
                    <p className="text-sm font-bold text-gray-800">Place Finger on Scanner</p>
                    <p className="text-xs text-gray-500 mt-1">Waiting for biometric capture...</p>
                  </div>
               ) : step.includes('PROCESSING') ? (
                  <div className="text-center">
                    <RefreshCw size={50} className="text-blue-600 animate-spin mb-6 mx-auto" />
                    <p className="text-sm font-bold text-gray-800">Processing Transaction</p>
                    <p className="text-xs text-gray-500 mt-1">Please do not refresh</p>
                  </div>
               ) : (
                  <>
                    <div className="w-full space-y-3 mb-6 text-left">
                       <label className="text-xs font-bold text-gray-500 uppercase">Auth Type</label>
                       <select value={authType} onChange={(e) => { setAuthType(e.target.value); setDevice(e.target.value === 'fingerprint' ? 'Mantra MFS100' : e.target.value === 'iris' ? 'Mantra MIS100' : 'Face Auth'); }} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 ring-blue-100 outline-none text-sm font-semibold cursor-pointer appearance-none">
                          <option value="fingerprint">Fingerprint</option>
                          <option value="iris">Iris</option>
                          <option value="face">Face</option>
                       </select>
                       
                       <label className="text-xs font-bold text-gray-500 uppercase mt-3 block">Select Device</label>
                       <select value={device} onChange={(e) => setDevice(e.target.value)} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 ring-blue-100 outline-none text-sm font-semibold cursor-pointer appearance-none">
                         {authType === 'fingerprint' && (
                           <>
                             <option>Mantra MFS100</option>
                             <option>Mantra MFS110 L1 Device</option>
                             <option>Morpho L1 (Idemia)</option>
                             <option>Morpho Legacy</option>
                             <option>StarTek L1 Device</option>
                             <option>AraTek Device</option>
                             <option>Evolute Device</option>
                             <option>Precision PB510</option>
                             <option>SecuGen Device</option>
                           </>
                         )}
                         {authType === 'iris' && (
                           <>
                             <option>Mantra MIS100</option>
                             <option>IriShield</option>
                           </>
                         )}
                         {authType === 'face' && (
                           <option>Face Auth</option>
                         )}
                       </select>
                    </div>

                    <div className="relative mb-8">
                       <div className="w-4 h-4 rounded-full bg-green-500 absolute top-0 right-0 animate-ping"></div>
                       <div className="w-4 h-4 rounded-full bg-green-500 absolute top-0 right-0 border-2 border-white"></div>
                       <Fingerprint size={80} className="text-gray-800" />
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                       <div className="w-2 h-2 rounded-full bg-green-500"></div>
                       <span className="text-sm font-bold text-gray-500">Scanner Ready</span>
                    </div>
                    
                    <button 
                      onClick={handleScanFinger}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-blue-200 transition-transform active:scale-95 flex items-center gap-2 mt-4"
                    >
                       <Fingerprint size={20} />
                       SCAN NOW
                    </button>
                  </>
               )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AepsPage;