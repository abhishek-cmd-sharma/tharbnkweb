import React, { useState } from 'react';
import { 
  Fingerprint, Landmark, RefreshCw, 
  Smartphone, Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '../../services/apiService';

const AadhaarPayPage = () => {
  const [amount, setAmount] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [scannerStatus, setScannerStatus] = useState('DISCONNECTED'); 

  const quickBanks = [
    { id: 'sbi', name: 'SBI', logo: '🏦' }, 
    { id: 'ippb', name: 'IPPB', logo: '📮' },
    { id: 'indian', name: 'Indian', logo: '🇮🇳' },
    { id: 'pnb', name: 'PNB', logo: '💸' },
    { id: 'boi', name: 'BOI', logo: '⭐' },
  ];

  const captureRDService = async () => {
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
                if (text.includes('status="READY"')) isReady = true;
                break;
              }
            }
          } catch (e) { }
        }

        if (!devicePort) return reject(new Error("No Biometric Device found. Please connect your device and ensure RD Service is running."));
        if (!isReady) return reject(new Error("Device is NOT READY. Please restart RD service."));

        const pidOptions = `<PidOptions ver="1.0"><Opts fCount="1" fType="2" iCount="0" pCount="0" format="0" pidVer="2.0" timeout="20000" posh="UNKNOWN" env="P" /></PidOptions>`;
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
            reject(new Error(match ? match[1] : "Biometric capture failed."));
          }
        } else {
          reject(new Error("Failed to capture biometric data."));
        }
      } catch (err) {
        reject(err);
      }
    });
  };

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
        
        const data = await apiService.post('/api/aeps2/aadhaarpay', {
            deviceIMEI: "WEB_MAC_123",
            mpin: "0000",
            aepsData: {
                bankName: selectedBank,
                bankIin: selectedBank,
                aadhaar: aadhaar,
                mobile: mobile,
                amount: amount,
                pidData: pidData,
                nationalBankIdentificationNumber: selectedBank
            }
        });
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
                  className={`flex flex-col items-center gap-3 min-w-[90px] cursor-pointer p-4 rounded-2xl border transition-all duration-300 ${
                    selectedBank === bank.id ? 'border-blue-500 bg-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'border-white/10 hover:bg-white/5 hover:-translate-y-1'
                  }`}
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
                    onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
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
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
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
                <div className={`w-2 h-2 rounded-full ${scannerStatus === 'SUCCESS' ? 'bg-green-400 shadow-[0_0_8px_#4ade80]' : 'bg-red-400 shadow-[0_0_8px_#f87171]'}`}></div>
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
