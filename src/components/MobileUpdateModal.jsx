import React, { useState } from 'react';
import { X, Loader2, Smartphone, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import config from '../config';

const MobileUpdateModal = ({ isOpen, onClose, existingMobileHint, onSuccess }) => {
  const [step, setStep] = useState(1); // 1 = Initiate, 2 = Verify
  const [newMobile, setNewMobile] = useState('');
  const [otpExisting, setOtpExisting] = useState('');
  const [otpNew, setOtpNew] = useState('');
  const [loading, setLoading] = useState(false);
  
  const BASE_URL = config.API_URL; // Adjust based on your environment

  if (!isOpen) return null;

  const handleInitiate = async () => {
    if (newMobile.length !== 10) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }
    
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/instantpay/outlet/mobile-update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ mobileNumber: newMobile })
      });
      
      const data = await response.json();
      
      if (response.ok && (data.success || data.status === 'SUCCESS')) {
        toast.success('OTP sent successfully to the new mobile number');
        setStep(2);
      } else {
        toast.error(data.message || 'Failed to initiate mobile update');
      }
    } catch (error) {
      console.error('Error initiating mobile update:', error);
      toast.error('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    if (otpExisting.length < 4 || otpNew.length < 4) {
      toast.error('Please enter both valid OTPs');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/instantpay/outlet/mobile-update/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ 
          existingMobileNumber: existingMobileHint, // Use the masked hint or get the actual mobile from context if needed
          newMobileNumber: newMobile, 
          otpExisting: otpExisting,
          otpNew: otpNew 
        })
      });
      
      const data = await response.json();
      
      if (response.ok && (data.success || data.status === 'SUCCESS')) {
        toast.success('Mobile number updated successfully!');
        if (onSuccess) {
          onSuccess(newMobile); // Pass back the new mobile number to retry onboarding
        }
      } else {
        toast.error(data.message || 'Failed to verify OTP');
      }
    } catch (error) {
      console.error('Error verifying mobile update OTP:', error);
      toast.error('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020617]/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className="bg-[#0f172a] border border-white/10 rounded-3xl w-full max-w-md shadow-[0_0_40px_rgba(59,130,246,0.15)] overflow-hidden relative flex flex-col">
        
        {/* Subtle top glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-blue-500/20 blur-[50px] pointer-events-none" />

        {/* Header */}
        <div className="px-6 py-5 flex items-center justify-between border-b border-white/10 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shadow-inner">
              <Smartphone size={20} className="shrink-0" />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg tracking-wide">Update Mobile</h2>
              <p className="text-xs text-slate-400">Resolve registry conflict</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-white hover:bg-white/10 p-2 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 relative z-10">
          <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl flex gap-3 items-start">
            <ShieldCheck className="text-amber-400 shrink-0 mt-0.5" size={20} />
            <div>
              <p className="text-sm text-amber-200/90 font-medium leading-relaxed">
                Your PAN/Aadhaar is already linked to mobile <span className="font-bold tracking-wider bg-amber-500/20 px-1.5 py-0.5 rounded text-amber-400">{existingMobileHint || 'XXXXXX1234'}</span> on InstantPay.
              </p>
              <p className="text-xs text-amber-200/60 mt-2">
                To continue onboarding, please update your mobile number to match this registry.
              </p>
            </div>
          </div>

          {step === 1 ? (
            <div className="space-y-5 animate-in slide-in-from-right-4 duration-300">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">New Mobile Number</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">+91</span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={newMobile}
                    onChange={(e) => setNewMobile(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 10-digit number"
                    className="w-full pl-14 pr-4 py-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all font-bold tracking-[0.2em] text-white placeholder-slate-600"
                  />
                </div>
              </div>
              <button
                onClick={handleInitiate}
                disabled={loading || newMobile.length !== 10}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-blue-600/20"
              >
                {loading ? <Loader2 size={20} className="animate-spin" /> : 'Send OTP'}
              </button>
            </div>
          ) : (
            <div className="space-y-5 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Verifying</p>
                  <p className="font-bold text-white tracking-wider">+91 {newMobile}</p>
                </div>
                <button 
                  onClick={() => setStep(1)}
                  className="ml-auto text-xs font-bold text-blue-400 hover:text-blue-300 bg-blue-400/10 px-3 py-1.5 rounded-full transition-colors"
                >
                  Change
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                    <span>OTP for {existingMobileHint || 'Old Number'}</span>
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={otpExisting}
                    onChange={(e) => setOtpExisting(e.target.value.replace(/\D/g, ''))}
                    placeholder="------"
                    className="w-full px-4 py-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all font-bold text-2xl tracking-[0.5em] text-center text-white placeholder-slate-700"
                  />
                </div>
                <div>
                  <label className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">
                    <span>OTP for +91 {newMobile}</span>
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={otpNew}
                    onChange={(e) => setOtpNew(e.target.value.replace(/\D/g, ''))}
                    placeholder="------"
                    className="w-full px-4 py-4 bg-black/20 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all font-bold text-2xl tracking-[0.5em] text-center text-white placeholder-slate-700"
                  />
                </div>
              </div>

              <button
                onClick={handleVerify}
                disabled={loading || otpExisting.length < 4 || otpNew.length < 4}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 active:scale-[0.98] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-emerald-600/20 mt-2"
              >
                {loading ? <Loader2 size={20} className="animate-spin" /> : 'Verify & Continue'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileUpdateModal;
