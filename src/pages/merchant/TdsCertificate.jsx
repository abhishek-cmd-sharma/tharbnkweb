import React, { useState } from 'react';
import { ChevronLeft, FileText, Download, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const TdsCertificate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [financialYear, setFinancialYear] = useState('2023-2024');

  const handleDownload = () => {
    setLoading(true);
    // Simulate backend call to generate PDF
    setTimeout(() => {
      setLoading(false);
      toast.success('TDS Certificate downloaded successfully!');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12 pt-6 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition"
          >
            <ChevronLeft size={20} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">TDS Certificate</h1>
            <p className="text-gray-500 text-sm mt-1">Download your tax deduction certificates</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xl shadow-gray-200/50">
          
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
            <FileText size={32} className="text-blue-600" />
          </div>
          
          <h2 className="text-xl font-bold text-gray-900 mb-2">Form 16A (TDS Certificate)</h2>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed">
            Download your TDS certificate for the selected financial year. This document serves as proof of tax deducted at source on your commission earnings.
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Select Financial Year</label>
              <select 
                value={financialYear}
                onChange={(e) => setFinancialYear(e.target.value)}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 ring-blue-500/20 focus:border-blue-500 transition-all text-gray-700 font-medium cursor-pointer appearance-none"
              >
                <option value="2023-2024">2023 - 2024</option>
                <option value="2022-2023">2022 - 2023</option>
                <option value="2021-2022">2021 - 2022</option>
              </select>
            </div>

            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-3">
               <ShieldCheck size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
               <p className="text-xs text-blue-900 leading-relaxed">
                 Your certificate is digitally signed and valid for all official tax filing purposes under the Income Tax Department of India.
               </p>
            </div>

            <button
              onClick={handleDownload}
              disabled={loading}
              className="w-full py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-bold text-lg shadow-lg shadow-gray-900/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:active:scale-100"
            >
              {loading ? (
                <>Generating PDF <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /></>
              ) : (
                <>Download Certificate <Download size={20} /></>
              )}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default TdsCertificate;
