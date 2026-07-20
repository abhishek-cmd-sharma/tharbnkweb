import React, { useEffect, useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import {
  CheckCircle, XCircle, Clock, Receipt, Share2, Download, Home, RefreshCcw
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const TransactionSuccess = ({
  status = 'success', // 'success', 'failed', 'pending'
  title,
  amount,
  transactionId,
  date,
  details = {},
  onRepeat,
  onHome
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);
  const receiptRef = useRef(null);

  const handleShare = async () => {
    if (!receiptRef.current) return;

    // Quick visual feedback
    const originalText = document.getElementById('share-btn-text');
    if (originalText) originalText.innerText = 'Preparing...';

    try {
      const canvas = await html2canvas(receiptRef.current, { scale: 2, useCORS: true });
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], `receipt_${transactionId || 'txn'}.png`, { type: 'image/png' });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              title: 'Transaction Receipt',
              files: [file],
            });
          } catch (e) {
            console.log('Share canceled or failed', e);
          }
        } else {
          // Fallback to downloading the image if sharing files isn't supported (like on desktop)
          const image = canvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.href = image;
          link.download = `receipt_${transactionId || 'txn'}.png`;
          link.click();
          alert('Direct image sharing is only supported on mobile devices. The receipt image has been downloaded instead!');
        }
        if (originalText) originalText.innerText = 'Share';
      });
    } catch (err) {
      console.error('Error sharing receipt', err);
      if (originalText) originalText.innerText = 'Share';
    }
  };

  const handleDownload = async () => {
    if (!receiptRef.current) return;
    try {
      const canvas = await html2canvas(receiptRef.current, { scale: 2, useCORS: true });
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `receipt_${transactionId || 'txn'}.png`;
      link.click();
    } catch (err) {
      console.error('Error downloading receipt', err);
    }
  };

  const getStatusConfig = () => {
    switch (status) {
      case 'success':
        return {
          icon: <CheckCircle size={48} className="text-white" />,
          color: 'bg-[#10B981]',
          textColor: isDark ? 'text-emerald-400' : 'text-[#10B981]',
          bgColor: isDark ? 'bg-emerald-900/30' : 'bg-[#ECFDF5]',
          defaultTitle: 'Payment Successful!'
        };
      case 'pending':
        return {
          icon: <Clock size={48} className="text-white" />,
          color: 'bg-[#F59E0B]',
          textColor: isDark ? 'text-amber-400' : 'text-[#F59E0B]',
          bgColor: isDark ? 'bg-amber-900/30' : 'bg-[#FFFBEB]',
          defaultTitle: 'Payment Pending'
        };
      case 'failed':
        return {
          icon: <XCircle size={48} className="text-white" />,
          color: 'bg-[#EF4444]',
          textColor: isDark ? 'text-red-400' : 'text-[#EF4444]',
          bgColor: isDark ? 'bg-red-900/30' : 'bg-[#FEF2F2]',
          defaultTitle: 'Payment Failed'
        };
      default:
        return {
          icon: <CheckCircle size={48} className="text-white" />,
          color: 'bg-[#10B981]',
          textColor: isDark ? 'text-emerald-400' : 'text-[#10B981]',
          bgColor: isDark ? 'bg-emerald-900/30' : 'bg-[#ECFDF5]',
          defaultTitle: 'Payment Successful!'
        };
    }
  };

  const config = getStatusConfig();
  const displayTitle = title || config.defaultTitle;

  useEffect(() => {
    setAnimate(true);
  }, []);

  const handleHome = () => {
    if (onHome) onHome();
    else navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] bg-transparent flex flex-col items-center justify-center py-12 px-4 font-sans">

      {/* Icon Animation Container */}
      <div ref={receiptRef} className={`transition-all duration-500 transform ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} w-full max-w-4xl ${isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white'} rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row`}>

        {/* Left Side: Status & Buttons */}
        <div className={`md:w-1/2 p-8 md:p-12 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r ${isDark ? 'border-slate-700' : 'border-gray-100'} ${config.bgColor}`}>
          <div className="flex-grow flex flex-col items-center justify-center">
            <div className={`w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-${config.color}/30 ${config.color}`}>
              {React.cloneElement(config.icon, { size: 64 })}
            </div>

            <h1 className={`text-3xl md:text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>{displayTitle}</h1>
            <h2 className={`text-4xl md:text-5xl font-extrabold ${config.textColor} mb-8`}>
              ₹{Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </h2>
          </div>

          {/* Action Buttons */}
          <div data-html2canvas-ignore="true" className="w-full space-y-3 mt-8 print:hidden">
            <div className="flex gap-3">
              <button onClick={handleShare} className="flex-1 bg-[#1427a0] hover:bg-blue-900 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-900/20">
                <Share2 size={18} /> <span id="share-btn-text">Share</span>
              </button>
              <button onClick={handleDownload} className={`flex-1 border-2 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors ${isDark ? 'bg-slate-700 border-slate-600 text-white hover:bg-slate-600' : 'bg-white border-[#1427a0] text-[#1427a0] hover:bg-blue-50'}`}>
                <Download size={18} /> Download
              </button>
            </div>

            <button
              onClick={handleHome}
              className={`w-full border-2 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors ${isDark ? 'bg-slate-800 border-slate-600 text-gray-300 hover:bg-slate-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              <Home size={18} /> Back to Home
            </button>

            {status === 'success' && onRepeat && (
              <button
                onClick={onRepeat}
                className="w-full bg-[#EEF2FF] text-[#1427a0] hover:bg-blue-100 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <RefreshCcw size={18} /> Make Another Recharge
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Receipt Details */}
        <div className={`relative md:w-1/2 p-8 md:p-12 flex flex-col ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl ${isDark ? 'bg-blue-900/40 text-blue-400' : 'bg-blue-50 text-[#1427a0]'}`}>
                <Receipt size={28} />
              </div>
              <div>
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Payment Receipt</h3>
                <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>Transaction Details</p>
              </div>
            </div>
            {status === 'success' && (
               <img src="/assets/billavenue/B_Assured_Logo_PNG.png" alt="B-Assured" className="h-[35px] object-contain" />
            )}
          </div>

          <div className="flex-grow space-y-6">
            <div className={`${isDark ? 'bg-slate-700/50 border-slate-600' : 'bg-gray-50 border-gray-100'} rounded-2xl p-6 border space-y-5`}>
              <div className="flex justify-between items-start">
                <span className={`text-sm font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>B-Connect TXN ID</span>
                <span className={`text-base font-bold text-right ${isDark ? 'text-white' : 'text-gray-900'}`}>{transactionId || 'N/A'}</span>
              </div>

              {Object.entries(details).map(([key, value], idx) => {
                if (!value || key === 'Error') return null;
                return (
                  <div key={idx} className="flex justify-between items-start">
                    <span className={`text-sm font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>{key}</span>
                    <span className={`text-base font-bold text-right ${isDark ? 'text-white' : 'text-gray-900'}`}>{value}</span>
                  </div>
                );
              })}

              <div className="flex justify-between items-start">
                <span className={`text-sm font-semibold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>Date & Time</span>
                <span className={`text-base font-bold text-right ${isDark ? 'text-white' : 'text-gray-900'}`}>{date || new Date().toLocaleString()}</span>
              </div>
            </div>

            <div className={`${isDark ? 'bg-blue-900/20 border-blue-800/30' : 'bg-blue-50/50 border-blue-100'} rounded-2xl p-6 border`}>
              <div className="flex justify-between items-center">
                <span className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Total Amount</span>
                <span className={`text-3xl font-extrabold ${config.textColor}`}>
                  ₹{Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default TransactionSuccess;
