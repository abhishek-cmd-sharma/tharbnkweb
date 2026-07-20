import React from 'react';
import { X, CheckCircle, XCircle, Clock } from 'lucide-react';

const TransactionModal = ({ isOpen, onClose, transaction }) => {
  if (!isOpen || !transaction) return null;

  const isCredit = transaction.type === 'credit' || transaction.walletTransactionType === 'credit' || (parseFloat(transaction.amount) > 0 && transaction.type !== 'debit');
  
  const getStatusIcon = (status) => {
    const s = status?.toUpperCase() || 'COMPLETED';
    if (s === 'SUCCESS' || s === 'COMPLETED') return <CheckCircle className="text-green-500" size={32} />;
    if (s === 'FAILED') return <XCircle className="text-red-500" size={32} />;
    return <Clock className="text-yellow-500" size={32} />;
  };

  const getStatusColor = (status) => {
    const s = status?.toUpperCase() || 'COMPLETED';
    if (s === 'SUCCESS' || s === 'COMPLETED') return 'text-green-600 bg-green-50 border-green-200';
    if (s === 'FAILED') return 'text-red-600 bg-red-50 border-red-200';
    return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm print:hidden">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">Transaction Details</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex flex-col items-center justify-center mb-6">
            <div className="mb-3">
              {getStatusIcon(transaction.status)}
            </div>
            <h3 className={`text-2xl font-bold ${isCredit ? 'text-green-600' : 'text-gray-900'}`}>
              {isCredit ? '+' : '-'} ₹{parseFloat(transaction.amount).toFixed(2)}
            </h3>
            <span className={`mt-2 px-3 py-1 text-xs font-bold rounded-full border ${getStatusColor(transaction.status)}`}>
              {transaction.status?.toUpperCase() || 'COMPLETED'}
            </span>
          </div>

          <div className="space-y-4">
            <DetailRow label="B-Connect TXN ID" value={transaction.transactionId || transaction._id?.slice(-8).toUpperCase() || 'N/A'} isCopyable />
            <DetailRow label="Reference ID" value={transaction.reference || 'N/A'} isCopyable />
            <DetailRow label="Date & Time" value={new Date(transaction.createdAt).toLocaleString('en-IN', {
              day: '2-digit', month: 'short', year: 'numeric',
              hour: '2-digit', minute: '2-digit', second: '2-digit'
            })} />
            <DetailRow label="Description" value={transaction.description || (isCredit ? 'Credit Received' : 'Service Debit')} />
            <DetailRow label="Category" value={transaction.category || 'Wallet'} />
            <DetailRow label="Closing Balance" value={transaction.closingBalance ? `₹${parseFloat(transaction.closingBalance).toFixed(2)}` : 'N/A'} />
            
            {transaction.remarks && (
              <DetailRow label="Remarks" value={transaction.remarks} />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 text-gray-800 font-medium rounded-lg hover:bg-gray-300 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const DetailRow = ({ label, value, isCopyable }) => (
  <div className="flex justify-between items-start border-b border-gray-50 pb-3 last:border-0 last:pb-0">
    <span className="text-sm text-gray-500 font-medium">{label}</span>
    <div className="flex items-center gap-2">
      <span className="text-sm font-bold text-gray-800 text-right max-w-[200px] break-words">{value}</span>
      {isCopyable && value !== 'N/A' && (
        <button 
          onClick={() => navigator.clipboard.writeText(value)}
          className="text-blue-500 hover:text-blue-700 text-xs font-medium"
          title="Copy"
        >
          Copy
        </button>
      )}
    </div>
  </div>
);

export default TransactionModal;
