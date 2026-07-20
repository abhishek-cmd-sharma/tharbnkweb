const fs = require('fs');
const path = require('path');

const microAtmContent = `import React, { useState } from 'react';
import { 
  CreditCard, Smartphone, Bluetooth, RefreshCw, 
  Wallet, Landmark, CheckCircle, XCircle, Loader2, IndianRupee, Server
} from 'lucide-react';
import toast from 'react-hot-toast';

const MicroAtmPage = () => {
  const [activeTab, setActiveTab] = useState('WITHDRAWAL'); 
  const [amount, setAmount] = useState('');
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);

  const BASE_URL = 'https://api.tharbnk.com';
  
  const [deviceStatus, setDeviceStatus] = useState('DISCONNECTED'); 

  const connectDevice = () => {
    setDeviceStatus('SEARCHING');
    setTimeout(() => {
      setDeviceStatus('CONNECTED');
      toast.success("Bluetooth Device Connected");
    }, 1500);
  };

  const initiateTransaction = async () => {
    if(deviceStatus !== 'CONNECTED') return toast.error("Please connect Micro ATM device first");
    if(!mobile || mobile.length !== 10) return toast.error("Please enter a valid 10-digit mobile number");
    if(activeTab === 'WITHDRAWAL' && (!amount || amount < 100)) return toast.error("Minimum amount is ₹100");
    
    setDeviceStatus('WAITING_SWIPE');
    setLoading(true);
    
    setTimeout(async () => {
        try {
            const res = await fetch(\`\${BASE_URL}/api/banking/micro-atm/cash-withdrawal\`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': \`Bearer \${localStorage.getItem('token')}\`
                },
                body: JSON.stringify({
                    amount: activeTab === 'WITHDRAWAL' ? amount : "0",
                    mobile: mobile,
                    referenceId: "MATM" + Date.now()
                })
            });
            const data = await res.json();
            if (data.success || data.status === 'SUCCESS') {
                setDeviceStatus('SUCCESS');
                toast.success(\`Transaction \${activeTab === 'WITHDRAWAL' ? 'Successful' : 'Checked'}\`);
            } else {
                setDeviceStatus('CONNECTED');
                toast.error("Transaction Failed: " + (data.message || "Declined by bank"));
            }
        } catch (err) {
            console.error(err);
            setDeviceStatus('CONNECTED');
            toast.error("Network Error or Bank Server Timeout");
        } finally {
            setLoading(false);
        }
    }, 2000); // 2 second mock delay for "swiping" card
  };

  const resetFlow = () => {
    setAmount('');
    setMobile('');
    setDeviceStatus('CONNECTED');
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white pb-12 pt-8 font-sans">
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        
        <div className="mb-8 text-center">
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 mb-2 tracking-tight">Micro ATM Premium</h1>
            <p className="text-gray-400 font-medium">Next-Generation Wireless Card Terminal Integration</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: TRANSACTION FORM */}
          <div className="lg:col-span-7 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden group hover:border-white/20 transition-all duration-500">
             <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10 group-hover:bg-blue-500/20 transition-all duration-500"></div>

             <div className="flex bg-black/20 p-2 rounded-2xl border border-white/10 mb-8">
                <button 
                  onClick={() => setActiveTab('WITHDRAWAL')}
                  className={\`flex-1 py-3 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 \${activeTab === 'WITHDRAWAL' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'}\`}
                >
                  <Wallet size={16} /> Cash Withdrawal
                </button>
                <button 
                  onClick={() => setActiveTab('BALANCE')}
                  className={\`flex-1 py-3 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 \${activeTab === 'BALANCE' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/5 hover:text-white'}\`}
                >
                  <Landmark size={16} /> Balance Enquiry
                </button>
             </div>

             <div className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Customer Mobile</label>
                   <div className="relative group/input">
                      <Smartphone className="absolute left-4 top-4 text-gray-500 group-focus-within/input:text-blue-400 transition-colors" size={20} />
                      <input 
                        type="tel" 
                        maxLength={10}
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value.replace(/\\D/g, ''))}
                        placeholder="Enter 10 Digit Number" 
                        className="w-full pl-12 pr-4 py-4 bg-black/20 border border-white/10 rounded-2xl outline-none font-bold tracking-widest text-white focus:ring-2 ring-blue-500/50 transition-all placeholder-gray-600"
                      />
                   </div>
                </div>

                {activeTab === 'WITHDRAWAL' && (
                  <div className="space-y-2 animate-fade-in">
                     <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Amount</label>
                     <div className="relative group/input">
                        <IndianRupee className="absolute left-4 top-4 text-gray-500 group-focus-within/input:text-green-400 transition-colors" size={20} />
                        <input 
                          type="number" 
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          placeholder="Min ₹100" 
                          className="w-full pl-12 pr-4 py-4 bg-black/20 border border-white/10 rounded-2xl outline-none font-bold text-xl text-white focus:ring-2 ring-green-500/50 transition-all placeholder-gray-600"
                        />
                     </div>
                     
                     <div className="flex gap-3 pt-3 flex-wrap">
                        {[500, 1000, 2000, 5000].map(amt => (
                           <button 
                             key={amt} 
                             onClick={() => setAmount(amt)}
                             className="px-5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-gray-300 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all active:scale-95"
                           >
                              ₹{amt}
                           </button>
                        ))}
                     </div>
                  </div>
                )}
                
                <div className="pt-6">
                   <button 
                     onClick={initiateTransaction}
                     disabled={deviceStatus === 'DISCONNECTED' || loading}
                     className={\`w-full py-5 rounded-2xl font-bold text-white shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-3 uppercase tracking-widest \${
                        deviceStatus === 'DISCONNECTED' ? 'bg-white/5 text-gray-500 border border-white/10 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]'
                     }\`}
                   >
                      {loading ? (
                         <> <Loader2 className="animate-spin" size={22} /> <span className="animate-pulse">WAITING FOR SWIPE...</span> </>
                      ) : (
                         <> <CreditCard size={22} /> INITIATE TRANSACTION </>
                      )}
                   </button>
                </div>
             </div>
          </div>

          {/* RIGHT: DEVICE STATUS PANEL */}
          <div className="lg:col-span-5 bg-gradient-to-b from-blue-600/20 to-gray-900/40 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[450px]">
             
             <div className="absolute -top-20 -left-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

             {/* Status Badge */}
             <div className={\`absolute top-6 right-6 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border \${
                deviceStatus === 'CONNECTED' || deviceStatus === 'WAITING_SWIPE' ? 'bg-green-500/10 text-green-400 border-green-500/20 shadow-[0_0_10px_rgba(74,222,128,0.2)]' : 
                deviceStatus === 'SUCCESS' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.2)]' :
                'bg-red-500/10 text-red-400 border-red-500/20'
             }\`}>
                <div className={\`w-2 h-2 rounded-full \${deviceStatus === 'CONNECTED' ? 'bg-green-400 animate-pulse' : deviceStatus === 'SUCCESS' ? 'bg-blue-400' : 'bg-red-400'}\`}></div>
                {deviceStatus.replace('_', ' ')}
             </div>

             {/* Device Visual */}
             <div className="relative z-10 mb-8 mt-4">
                {deviceStatus === 'SEARCHING' ? (
                   <div className="relative p-6 bg-white/5 rounded-full border border-white/10">
                      <Bluetooth size={70} className="text-blue-400 animate-pulse" />
                      <div className="absolute inset-0 border-4 border-blue-400/30 rounded-full animate-ping"></div>
                   </div>
                ) : deviceStatus === 'WAITING_SWIPE' ? (
                   <div className="flex flex-col items-center animate-bounce">
                      <CreditCard size={90} className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
                      <span className="text-white font-bold mt-6 tracking-widest">SWIPE CARD NOW</span>
                   </div>
                ) : deviceStatus === 'SUCCESS' ? (
                   <div className="flex flex-col items-center">
                      <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6 border border-green-500/30 shadow-[0_0_30px_rgba(74,222,128,0.3)]">
                         <CheckCircle size={50} className="text-green-400" />
                      </div>
                      <h4 className="text-white font-black text-2xl tracking-tight">SUCCESS!</h4>
                      <button onClick={resetFlow} className="mt-4 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full text-xs font-bold transition-all uppercase tracking-widest border border-white/5 text-gray-300">New Txn</button>
                   </div>
                ) : deviceStatus === 'CONNECTED' ? (
                    <div className="relative p-6 bg-white/5 rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
                        <Bluetooth size={70} className="text-green-400" />
                    </div>
                ) : (
                    <div className="relative p-6 bg-white/5 rounded-3xl border border-white/10">
                        <Bluetooth size={70} className="text-gray-600" />
                    </div>
                )}
             </div>

             {deviceStatus !== 'SUCCESS' && (
                 <>
                     <h3 className="text-white font-bold text-xl mb-3 relative z-10 tracking-wide">
                        {deviceStatus === 'DISCONNECTED' ? "Device Not Paired" : 
                         deviceStatus === 'SEARCHING' ? "Searching Device..." : 
                         deviceStatus === 'CONNECTED' ? "Device Ready" : ""}
                     </h3>
                     
                     <p className="text-gray-400 text-sm text-center mb-10 max-w-[250px] relative z-10 leading-relaxed font-medium">
                        {deviceStatus === 'DISCONNECTED' 
                          ? "Ensure your Micro ATM device is turned on and Bluetooth is enabled." 
                          : "Device connected successfully. Ready for transaction."}
                     </p>
        
                     {deviceStatus === 'DISCONNECTED' ? (
                        <button 
                          onClick={connectDevice}
                          className="bg-white text-black hover:bg-gray-200 font-black py-4 px-10 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all active:scale-95 relative z-10 tracking-widest uppercase"
                        >
                           PAIR TERMINAL
                        </button>
                     ) : deviceStatus === 'CONNECTED' ? (
                        <button 
                          onClick={() => setDeviceStatus('DISCONNECTED')}
                          className="text-gray-500 hover:text-white text-xs font-bold flex items-center gap-2 transition-colors relative z-10 uppercase tracking-widest"
                        >
                           <XCircle size={14} /> Disconnect
                        </button>
                     ) : null}
                 </>
             )}

          </div>

        </div>
      </div>
    </div>
  );
};

export default MicroAtmPage;
`;

fs.writeFileSync(path.join(__dirname, 'MicroATM.jsx'), microAtmContent);
console.log("Updated MicroATM.jsx");
