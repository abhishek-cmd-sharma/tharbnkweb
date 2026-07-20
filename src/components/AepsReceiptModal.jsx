import React from 'react';
import { X, Printer, CheckCircle, XCircle } from 'lucide-react';

const AepsReceiptModal = ({ isOpen, onClose, transaction, user }) => {
  if (!isOpen || !transaction) return null;

  const isSuccess = transaction.status?.toLowerCase() === 'success' || transaction.status?.toLowerCase() === 'completed';
  const meta = transaction.meta || {};

  // Infer AEPS transaction type
  const desc = transaction.description?.toLowerCase() || '';
  let txnType = 'Transaction Status';
  if (desc.includes('mini statement') || desc.includes('ministatement')) txnType = 'Mini Statement';
  else if (desc.includes('balance enquiry') || desc.includes('enquiry') || desc.includes('balance')) txnType = 'Balance Enquiry';
  else if (desc.includes('withdrawal') || desc.includes('withdraw')) txnType = 'Cash Withdrawal';
  else if (desc.includes('deposit')) txnType = 'Cash Deposit';
  else if (desc.includes('aadhaar pay')) txnType = 'Aadhaar Pay';

  // Parse fields
  const amount = parseFloat(transaction.amount || 0).toFixed(2);
  const balance = meta.bankAccountBalance || meta.balance || transaction.closingBalance || 'N/A';
  const rrn = meta.operatorId || meta.rrn || meta.externalRef || 'N/A';
  
  let rawAadhaar = meta.accountNumber || meta.aadhaar || meta.maskedAadhaar || meta.aadhaarLast4;
  const aadhaarNo = rawAadhaar ? (String(rawAadhaar).includes('X') ? rawAadhaar : `XXXXXXXX${String(rawAadhaar).slice(-4)}`) : 'XXXXXXXXXXXX';
  
  const bankName = meta.bankName || 'N/A';
  const agentId = user?.instantPay?.outletId || user?.outletId || user?._id || 'N/A';
  const mobile = meta.customerMobile || user?.mobile || 'N/A';
  const refId = transaction.reference || transaction.transactionId || transaction._id;
  const dateStr = new Date(transaction.createdAt).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm print:bg-white print:backdrop-blur-none p-4 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-md my-auto flex flex-col relative print:w-full print:max-w-none">
        
        {/* Modal Controls (Hidden on Print) */}
        <div className="flex justify-end gap-3 mb-4 print:hidden w-full max-w-[400px] mx-auto">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-50 shadow-sm transition"
          >
            <Printer size={18} /> Print Receipt
          </button>
          <button 
            onClick={onClose}
            className="p-2 bg-white/20 text-white rounded-full hover:bg-white/30 transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Receipt Card */}
        <div id="receipt-card" className="bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-[400px] mx-auto print:shadow-none print:max-w-[80mm] print:mx-auto">
          {/* Top Notch Status */}
          <div className={`h-2 w-full ${isSuccess ? 'bg-green-500' : 'bg-red-500'}`} />

          {/* Header */}
          <div className="p-6 text-center border-b border-gray-100">
            <h2 className="text-2xl font-extrabold text-blue-800 tracking-tight">TharBnk</h2>
            <p className="text-xs text-gray-500 mt-1 font-medium tracking-widest">AADHAAR ENABLED PAYMENT SYSTEM</p>
          </div>

          <div className="p-6">
            <div className="flex flex-col items-center mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-1">{txnType}</h3>
              <p className="text-xs text-gray-500">{dateStr}</p>
            </div>

            <div className="space-y-4 text-sm">
              <ReceiptRow label="Status" value={
                <span className={`flex items-center gap-1 font-bold ${isSuccess ? 'text-green-600' : 'text-red-600'}`}>
                  {isSuccess ? <CheckCircle size={14} /> : <XCircle size={14} />}
                  {transaction.status?.toUpperCase()}
                </span>
              } />
              
              <ReceiptRow label="Amount" value={<span className="font-bold text-gray-900">₹{amount}</span>} />
              <ReceiptRow label="Bank Name" value={bankName} />
              <ReceiptRow label="Aadhaar No." value={aadhaarNo} />
              <ReceiptRow label="A/c Balance" value={balance !== 'N/A' ? `₹${balance}` : 'N/A'} />
              <ReceiptRow label="Order ID" value={refId} className="font-mono text-xs" />
              <ReceiptRow label="RRN" value={rrn} className="font-mono text-xs" />
              <ReceiptRow label="Customer Mobile" value={mobile} />
              <ReceiptRow label="Agent ID" value={agentId} className="font-mono text-xs" />
            </div>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-dashed border-gray-200 text-center">
              <p className="text-xs text-gray-500 italic">Thank you for transacting at TharBnk.</p>
              <p className="text-[10px] text-gray-400 mt-1">This is a system generated receipt and does not require a signature.</p>
              <p className="text-[10px] text-blue-500 mt-2 font-medium">support@tharbnk.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ReceiptRow = ({ label, value, className = '' }) => (
  <div className="flex justify-between items-start gap-4">
    <span className="text-gray-500 font-medium shrink-0">{label}</span>
    <span className={`text-gray-800 text-right break-all ${className}`}>{value}</span>
  </div>
);

export default AepsReceiptModal;
