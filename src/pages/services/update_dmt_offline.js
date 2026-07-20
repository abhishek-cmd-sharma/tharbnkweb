const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'DomesticMoneyTransfer.jsx');
let content = fs.readFileSync(filePath, 'utf-8');

// Add Cloud, CloudOff icon imports
content = content.replace(/Fingerprint\n} from 'lucide-react';/, "Fingerprint, CloudOff, Cloud\n} from 'lucide-react';");

// Add offline state
content = content.replace(/const \[activeTab, setActiveTab\] = useState\('YES_BANK'\); \/\/ 'YES_BANK', 'CHANNEL_2'/, `const [activeTab, setActiveTab] = useState('YES_BANK'); // 'YES_BANK', 'CHANNEL_2'\n  const [isOfflineMode, setIsOfflineMode] = useState(false);`);

// Update confirmTransfer logic
const newConfirmLogic = `const confirmTransfer = async () => {
    if(!amount || amount < 10) return toast.error("Please enter a valid amount");
    if(!mpin) return toast.error("Please enter your M-PIN");
    
    setLoading(true);
    try {
       if (isOfflineMode) {
          const res = await fetch(\`\${BASE_URL}/api/wallet/offline-request\`, {
             method: 'POST',
             headers: { 'Content-Type': 'application/json', 'Authorization': \`Bearer \${localStorage.getItem('token')}\` },
             body: JSON.stringify({ 
                requestType: 'DMT_OFFLINE',
                amount: amount, 
                details: JSON.stringify({
                   beneficiaryName: selectedBeneficiary.name,
                   accountNumber: selectedBeneficiary.accno,
                   ifsc: selectedBeneficiary.ifsc,
                   bankName: selectedBeneficiary.bankname,
                   senderMobile: senderMobile,
                   mpin: mpin
                }),
                paymentMode: 'WALLET'
             })
          });
          const data = await res.json();
          if(data.success || data.Data?.status === 1) {
             setTxnResponse({ transactionId: data.data?._id || data.Data?.reference || 'OFFLINE_REQ_QUEUED' });
             setCurrentStep('SUCCESS');
             toast.success("Offline request submitted to admin successfully.");
             fetchHistory();
          } else {
             toast.error(data.message || "Offline Transfer Failed");
          }
       } else {
           const res = await fetch(\`\${BASE_URL}/api/dmt/transfer\`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', 'Authorization': \`Bearer \${localStorage.getItem('token')}\` },
              body: JSON.stringify({ 
                 mobile: senderMobile, 
                 referenceid: selectedBeneficiary.bene_id, 
                 amount: amount, 
                 mpin: mpin 
              })
           });
           const data = await res.json();
           if(data.Data && data.Data.status === 1) {
              setTxnResponse(data.Data);
              setCurrentStep('SUCCESS');
              fetchHistory();
           } else {
              toast.error(data.message || data.Data?.message || "Transfer Failed");
           }
       }
    } catch(err) {
       toast.error("Network Error");
    } finally {
       setLoading(false);
    }
  };`;

content = content.replace(/const confirmTransfer = async \(\) => \{[\s\S]*?finally \{\s*setLoading\(false\);\s*\}\s*\};/, newConfirmLogic);

// Add the toggle to UI (beside the DMT channel tabs)
const tabsHtml = `{/* --- TABS SECTION --- */}
        <div className="bg-white/5 rounded-t-xl border border-white/10 flex overflow-hidden justify-between items-center">
           <div className="flex flex-1">
               <button 
                 onClick={() => setActiveTab('YES_BANK')}
                 className={\`flex-1 py-4 text-sm font-bold border-b-2 transition-colors \${activeTab === 'YES_BANK' ? 'border-blue-600 text-blue-600 bg-blue-50/50' : 'border-transparent text-gray-400 hover:bg-black/20'}\`}
               >
                 DMT Channel 1
               </button>
               <button 
                 onClick={() => setActiveTab('CHANNEL_2')}
                 className={\`flex-1 py-4 text-sm font-bold border-b-2 transition-colors border-l \${activeTab === 'CHANNEL_2' ? 'border-b-blue-600 text-blue-600' : 'border-b-transparent text-gray-400 hover:bg-black/20'}\`}
               >
                 DMT Channel 2
               </button>
           </div>
           
           {/* Offline Toggle */}
           <div className="px-6 border-b border-l border-white/10 bg-white/5 h-full flex items-center justify-center py-3">
              <button 
                 onClick={() => setIsOfflineMode(!isOfflineMode)}
                 className={\`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all border \${isOfflineMode ? 'bg-orange-500/20 text-orange-400 border-orange-500/50 shadow-[0_0_10px_rgba(249,115,22,0.3)]' : 'bg-white/10 text-gray-400 border-white/20 hover:bg-white/20'}\`}
                 title="Queue transfer for admin processing if live API is down."
              >
                 {isOfflineMode ? <CloudOff size={14} /> : <Cloud size={14} />}
                 {isOfflineMode ? 'OFFLINE MODE: ON' : 'OFFLINE MODE: OFF'}
              </button>
           </div>
        </div>`;

content = content.replace(/\{\/\* --- TABS SECTION --- \*\/\}\s*<div className="bg-white\/5 rounded-t-xl border border-white\/10 flex overflow-hidden">[\s\S]*?<div className="flex-grow border-b border-white\/10 border-l bg-white\/5"><\/div>\s*<\/div>/, tabsHtml);

// Make the payment button indicate Offline if ON
const buttonRegex = /\{loading \? <Loader2 className="animate-spin" size=\{20\} \/> : 'PAY NOW'\}/;
content = content.replace(buttonRegex, "{loading ? <Loader2 className=\"animate-spin\" size={20} /> : isOfflineMode ? 'QUEUE OFFLINE TRANSFER' : 'PAY NOW'}");

const buttonClassRegex = /<button onClick=\{confirmTransfer\} disabled=\{loading\} className="flex-1 bg-green-600 text-white font-bold py-3.5 rounded-3xl hover:bg-green-700 transition shadow-lg flex justify-center items-center">/;
content = content.replace(buttonClassRegex, `<button onClick={confirmTransfer} disabled={loading} className={\`flex-1 text-white font-bold py-3.5 rounded-3xl transition shadow-lg flex justify-center items-center \${isOfflineMode ? 'bg-orange-600 hover:bg-orange-700 shadow-orange-900/50' : 'bg-green-600 hover:bg-green-700'}\`}>`);


fs.writeFileSync(filePath, content);
console.log("Offline mode integrated into DMT successfully");
