import React, { useState } from 'react';
import { Lock, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import apiService from '../services/apiService';

const MpinVerification = ({ onSuccess, onCancel, isDark = true }) => {
  const [pin, setPin] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);

  const handlePinChange = (element, index) => {
    if (isNaN(element.value)) return;
    const newPin = [...pin];
    newPin[index] = element.value;
    setPin(newPin);
    if (element.nextSibling && element.value) {
      element.nextSibling.focus();
    }
  };

  const handleVerify = async () => {
    const mpin = pin.join('');
    if (mpin.length < 4) {
      return toast.error("Please enter 4 digit MPIN");
    }
    
    setLoading(true);
    try {
      // Connect to the verify MPIN API
      const response = await apiService.post('/api/user/verify-mpin', { mpin });
      
      if (response.success) {
        toast.success("MPIN Verified Successfully");
        if (onSuccess) onSuccess(mpin);
      } else {
        toast.error(response.message || "Invalid MPIN");
        setPin(['', '', '', '']);
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to verify MPIN");
      setPin(['', '', '', '']);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#111827] text-white' : 'bg-gray-50 text-gray-900'} flex items-center justify-center p-4 font-sans`}>
      <div className={`${isDark ? 'bg-[#1f2937]' : 'bg-white'} w-full max-w-md rounded-[2rem] shadow-2xl p-10 text-center`}>
         <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
            <Lock size={32} className="text-blue-600" />
         </div>
         
         <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Enter M-PIN</h3>
         <p className={`text-[15px] leading-relaxed mb-8 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Please enter your 4-digit security PIN to authorize<br/>payment.
         </p>

         <div className="flex justify-center gap-4 mb-10">
            {pin.map((digit, index) => (
              <input
                key={index}
                type="password"
                maxLength="1"
                value={digit}
                onChange={(e) => handlePinChange(e.target, index)}
                className={`w-14 h-14 border-2 rounded-2xl text-center text-2xl font-bold focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none transition-all ${
                  isDark ? 'border-gray-600 bg-[#374151] text-white' : 'border-gray-300 bg-gray-50 text-gray-900'
                }`}
              />
            ))}
         </div>

         <button 
           onClick={handleVerify}
           disabled={pin.join('').length < 4 || loading}
           className="w-full bg-[#4f46e5] hover:bg-[#4338ca] disabled:bg-gray-600 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(79,70,229,0.4)] text-white font-bold py-4 rounded-2xl transition-all duration-300 flex justify-center items-center gap-2 tracking-wide"
         >
           {loading ? <Loader2 className="animate-spin" size={20} /> : null}
           {loading ? 'VERIFYING...' : 'VERIFY & PAY'}
         </button>
         
         {onCancel && (
           <button 
             onClick={onCancel}
             className={`w-full mt-6 font-bold hover:text-white transition-colors ${isDark ? 'text-gray-400' : 'text-gray-500 hover:text-gray-900'}`}
           >
             Cancel
           </button>
         )}
      </div>
    </div>
  );
};

export default MpinVerification;
