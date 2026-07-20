import React, { useState } from 'react';
import { ChevronRight, ChevronDown, FileText, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ComplaintTracking = () => {
  const navigate = useNavigate();
  const [complaintId, setComplaintId] = useState('');
  const [status, setStatus] = useState(null); // 'SUCCESS' or null

  const handleCheckStatus = () => {
    if (complaintId.trim() !== '') {
      setStatus('SUCCESS');
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      {/* Top Header */}
      <div className="bg-[#7BC4F4] h-16 flex items-center justify-end px-6 shadow-sm">
        <img 
          src="/assets/billavenue/Bharat_Connect_Reverse_Logo_PNG.png" 
          alt="Bharat Connect" 
          className="h-10 object-contain brightness-0 invert" 
          style={{ filter: 'brightness(0) invert(1)' }}
        />
      </div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-64 bg-[#7BC4F4] text-slate-800 flex flex-col shadow-md font-medium text-sm">
          <div 
            className="p-4 hover:bg-[#68B6E8] cursor-pointer flex justify-between items-center transition-colors"
            onClick={() => navigate('/all-bill-payments')}
          >
            <span>BillPay</span>
            <ChevronRight size={16} />
          </div>
          
          <div>
            <div className="p-4 hover:bg-[#68B6E8] cursor-pointer flex justify-between items-center transition-colors bg-[#68B6E8]">
              <div className="flex items-center gap-3">
                <FileText size={16} />
                <span>Complaint</span>
              </div>
              <ChevronDown size={16} />
            </div>
            
            <div className="flex flex-col ml-8 py-2 space-y-4 text-sm mt-2">
              <span className="cursor-pointer hover:text-black transition-colors">Complaint Registration</span>
              <span className="cursor-pointer font-bold text-black">Complaint Tracking</span>
              <span className="cursor-pointer hover:text-black transition-colors">Description content</span>
              <span className="cursor-pointer hover:text-black transition-colors">Search Transaction</span>
            </div>
          </div>
          
          <div className="p-4 mt-4 hover:bg-[#68B6E8] cursor-pointer flex items-center gap-3 transition-colors" onClick={() => navigate('/dashboard')}>
            <Home size={16} />
            <span>Dashboard</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-10 relative">
          <h2 className="text-[#E74C3C] text-xl font-bold mb-8">Check Complaint Status</h2>
          
          {status === null ? (
            <div className="max-w-md">
              <label className="block text-slate-700 font-medium mb-2 text-sm">Complaint ID</label>
              <input 
                type="text" 
                value={complaintId}
                onChange={(e) => setComplaintId(e.target.value)}
                placeholder="Enter Complaint ID"
                className="w-full p-2.5 border-2 border-blue-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600 text-slate-800 font-medium mb-6"
              />
              <button 
                onClick={handleCheckStatus}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-8 rounded shadow-sm transition-colors"
              >
                Okay
              </button>
            </div>
          ) : (
            <div className="max-w-md">
               <h3 className="text-lg font-bold text-slate-800 mb-8">Your complaint Status SUCCESS</h3>
               
               <div className="space-y-6 mb-8 text-slate-800">
                 <div className="flex items-center">
                    <span className="font-bold w-40">ComplaintAssigned :</span>
                    <span className="font-medium">CC AVENUE</span>
                 </div>
                 <div className="flex items-center">
                    <span className="font-bold w-40">ComplaintId :</span>
                    <span className="font-medium">{complaintId}</span>
                 </div>
                 <div className="flex items-center">
                    <span className="font-bold w-40">ComplaintStatus :</span>
                    <span className="font-medium">SUCCESS</span>
                 </div>
               </div>

               <button 
                 onClick={() => { setStatus(null); setComplaintId(''); }}
                 className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-8 rounded shadow-sm transition-colors ml-20"
               >
                 Okay
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplaintTracking;
