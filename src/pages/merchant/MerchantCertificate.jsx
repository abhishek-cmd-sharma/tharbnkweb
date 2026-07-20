import React, { useState } from 'react';
import { ChevronLeft, Award, Download, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const MerchantCertificate = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleDownload = () => {
    setLoading(true);
    // Simulate backend call to generate PDF certificate
    setTimeout(() => {
      setLoading(false);
      toast.success('Merchant Certificate downloaded successfully!');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12 pt-6 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition"
          >
            <ChevronLeft size={20} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Authorized Certificate</h1>
            <p className="text-gray-500 text-sm mt-1">View and download your official TharBnk certification</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Certificate Preview */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl shadow-gray-200/50 flex flex-col items-center text-center relative overflow-hidden group">
             <div className="w-full aspect-[1/1.4] border-8 border-gray-100 rounded-2xl flex flex-col items-center justify-center p-6 bg-gradient-to-b from-white to-gray-50 relative">
                
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-2 bg-blue-600" />
                <div className="absolute top-6 left-6 w-16 h-16 opacity-10">
                   <Award size={64} className="text-blue-900" />
                </div>
                
                <h3 className="text-2xl font-serif font-black text-gray-900 mb-2">TharBnk</h3>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-8">Authorized Partner</p>
                
                <p className="text-xs text-gray-600 mb-2 italic">This is to certify that</p>
                <h4 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-300 pb-2 w-full truncate">
                   {user?.fullName || user?.firstName || 'Retailer Name'}
                </h4>
                
                <p className="text-xs text-gray-600 mb-8 leading-relaxed max-w-[80%] italic">
                  is an officially authorized partner of TharBnk, verified and approved to provide digital banking and utility services.
                </p>

                <div className="mt-auto w-full flex justify-between items-end">
                   <div className="text-center">
                      <div className="w-16 h-px bg-gray-400 mx-auto mb-1" />
                      <p className="text-[8px] text-gray-500">Authorized Signatory</p>
                   </div>
                   <div className="w-12 h-12 rounded-full border border-red-200 flex items-center justify-center">
                      <span className="text-red-500 font-bold text-[8px] rotate-[-15deg] uppercase">Valid</span>
                   </div>
                </div>

             </div>
          </div>

          {/* Details & Download */}
          <div className="space-y-6">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-2">
              <Award size={32} className="text-blue-600" />
            </div>
            <h2 className="text-2xl font-black text-gray-900">Showcase Your Trust</h2>
            <p className="text-gray-500 leading-relaxed">
              Displaying this certificate at your shop builds trust with your customers. It proves that you are a verified and authorized provider of banking, utility, and financial services through TharBnk.
            </p>

            <ul className="space-y-3 py-4">
               <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                  <ShieldCheck size={18} className="text-green-500" /> Digitally verifiable QR code included
               </li>
               <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                  <ShieldCheck size={18} className="text-green-500" /> High-resolution print-ready format
               </li>
            </ul>

            <button
              onClick={handleDownload}
              disabled={loading}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-600/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:active:scale-100"
            >
              {loading ? (
                <>Generating PDF <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /></>
              ) : (
                <>Download High-Res PDF <Download size={20} /></>
              )}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default MerchantCertificate;
