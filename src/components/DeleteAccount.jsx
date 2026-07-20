import React, { useState } from 'react';
import { ShieldAlert, Trash2 } from 'lucide-react';

const DeleteAccount = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-[100vh] bg-gray-50 flex flex-col items-center py-20 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[400px] bg-[#111827] rounded-b-[4rem] shadow-xl transition-all"></div>

      <div className="relative z-10 w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden mt-6 border border-gray-100 transition-all duration-300 transform">
        
        {/* Header Section */}
        <div className="bg-red-50 p-8 md:p-10 border-b border-red-100 flex flex-col md:flex-row items-start gap-6">
          <div className="bg-red-100 text-red-600 p-4 rounded-2xl shadow-sm">
            <ShieldAlert size={40} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 mb-3 tracking-tight">Request Account Deletion</h1>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
              We're sorry to see you go. If you are sure you want to delete your account and all associated data, please fill out the request form below. This process may take up to 48 hours.
            </p>
          </div>
        </div>

        {/* Form Section */}
        <div className="p-8 md:p-12">
          {submitted ? (
            <div className="text-center py-10 animate-fade-in">
              <div className="w-24 h-24 bg-green-50 border-4 border-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                <Trash2 size={40} />
              </div>
              <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">Request Submitted</h2>
              <p className="text-gray-500 font-medium max-w-md mx-auto leading-relaxed">
                Your account deletion request has been successfully submitted to our compliance team. We will process it completely and notify you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2 uppercase tracking-wide">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Enter your registered name" 
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500 transition-all shadow-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2 uppercase tracking-wide">Registered Email / Mobile</label>
                <input 
                  type="text" 
                  required
                  placeholder="Email or Mobile number" 
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500 transition-all shadow-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2 uppercase tracking-wide">Reason for leaving</label>
                <textarea 
                  required
                  rows="4"
                  placeholder="Please let us know how we can improve..." 
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500 transition-all shadow-sm resize-none font-medium"
                ></textarea>
              </div>

              {/* Warning Checkbox */}
              <div className="flex items-start gap-4 p-5 bg-orange-50 rounded-2xl border border-orange-100 mt-8 group">
                <div className="p-1.5 bg-white rounded-lg shadow-sm">
                  <input type="checkbox" required className="w-5 h-5 accent-red-600 cursor-pointer" id="confirm" />
                </div>
                <label htmlFor="confirm" className="text-sm font-bold text-orange-900 leading-relaxed cursor-pointer opacity-90 group-hover:opacity-100 transition-opacity">
                  I understand that this action is permanent and cannot be undone. All my wallet balances, transaction history, and KYC data will be permanently removed.
                </label>
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  className="w-full flex justify-center items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-black text-lg py-5 px-6 rounded-2xl shadow-xl shadow-red-600/20 transition-all hover:-translate-y-1 active:scale-[0.98] active:translate-y-0"
                >
                  Confirm Deletion <Trash2 size={24} />
                </button>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeleteAccount;
