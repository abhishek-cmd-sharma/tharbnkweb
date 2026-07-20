import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Search, Filter, ArrowDownRight, ArrowUpRight, Loader2, Download, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import TransactionModal from '../components/TransactionModal';
import AepsReceiptModal from '../components/AepsReceiptModal';

import config from '../config';

const Reports = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [isTxnModalOpen, setIsTxnModalOpen] = useState(false);
  const [isAepsModalOpen, setIsAepsModalOpen] = useState(false);

  const BASE_URL = config.API_URL;

  useEffect(() => {
    fetchTransactions();
  }, [filter]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const query = filter !== 'All' ? `?type=${filter.toLowerCase()}` : '';
      const response = await fetch(`${BASE_URL}/api/wallet/transactions${query}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('TharBnk_token')}`
        }
      });
      const data = await response.json();
      if (data.success) {
        const responseData = data.data;
        const txnArray = Array.isArray(responseData) 
          ? responseData 
          : (responseData?.transactions || responseData?.data || []);
        setTransactions(Array.isArray(txnArray) ? txnArray : []);
      } else {
        toast.error(data.message || "Failed to load transactions.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while fetching reports.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const s = status?.toUpperCase() || 'COMPLETED';
    if (s === 'SUCCESS' || s === 'COMPLETED') return 'bg-green-100 text-green-700';
    if (s === 'FAILED') return 'bg-red-100 text-red-700';
    return 'bg-yellow-100 text-yellow-700';
  };

  const filteredTransactions = transactions.filter(txn => {
    const term = search.toLowerCase();
    const reference = String(txn.reference || txn.transactionId || txn._id || '').toLowerCase();
    const desc = String(txn.description || '').toLowerCase();
    return reference.includes(term) || desc.includes(term);
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
            
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Transaction Reports</h1>
            <p className="text-gray-500 mt-1">View and download your ledger history</p>
          </div>
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 shadow-sm transition">
            <Download size={18} /> Export CSV
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="flex overflow-x-auto w-full md:w-auto gap-2 pb-2 md:pb-0 hide-scrollbar">
            {['All', 'Credit', 'Debit', 'Commission', 'Recharge', 'AEPS'].map(type => (
              <button 
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${filter === type ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex w-full md:w-auto gap-3">
             <div className="relative flex-grow md:w-64">
               <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
               <input 
                 type="text" 
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
                 placeholder="Search Txn ID..." 
                 className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 ring-blue-100 text-sm"
               />
             </div>
             <button className="bg-gray-100 p-2 rounded-lg text-gray-600 hover:bg-gray-200 transition">
               <Calendar size={20} />
             </button>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-blue-600">
               <Loader2 className="animate-spin mb-4" size={32} />
               <p className="font-medium text-gray-600">Loading your reports...</p>
            </div>
          ) : filteredTransactions.length === 0 ? (
            <div className="text-center py-20">
               <Filter size={48} className="mx-auto text-gray-300 mb-4" />
               <h3 className="text-lg font-bold text-gray-800">No transactions found</h3>
               <p className="text-gray-500">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-100">
                    <th className="p-4 font-bold">Transaction Details</th>
                    <th className="p-4 font-bold">Reference ID</th>
                    <th className="p-4 font-bold">Date & Time</th>
                    <th className="p-4 font-bold text-center">Status</th>
                    <th className="p-4 font-bold text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredTransactions.map((txn, idx) => {
                    const isCredit = txn.type === 'credit' || txn.walletTransactionType === 'credit' || (parseFloat(txn.amount) > 0 && txn.type !== 'debit');
                    
                    const handleRowClick = () => {
                      setSelectedTransaction(txn);
                      if (txn.category?.toLowerCase() === 'aeps' || txn.transactionType?.toLowerCase() === 'aeps') {
                        setIsAepsModalOpen(true);
                      } else {
                        setIsTxnModalOpen(true);
                      }
                    };

                    return (
                      <tr key={txn._id || idx} onClick={handleRowClick} className="hover:bg-blue-50/50 transition-colors cursor-pointer group">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isCredit ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                               {isCredit ? <ArrowDownRight size={20} /> : <ArrowUpRight size={20} />}
                            </div>
                            <div>
                              <p className="font-bold text-gray-800 text-sm">{txn.description || (isCredit ? 'Credit Received' : 'Service Debit')}</p>
                              <p className="text-xs text-gray-500 mt-0.5">{txn.category || 'Wallet'}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-mono text-sm text-gray-600">
                          {txn.reference || txn.transactionId || txn._id?.slice(-8).toUpperCase() || 'N/A'}
                        </td>
                        <td className="p-4 text-sm text-gray-600">
                          {new Date(txn.createdAt).toLocaleString('en-IN', {
                            day: '2-digit', month: 'short', year: 'numeric',
                            hour: '2-digit', minute: '2-digit'
                          })}
                        </td>
                        <td className="p-4 text-center">
                          <span className={`inline-block px-2.5 py-1 text-xs font-bold rounded-md ${getStatusColor(txn.status)}`}>
                            {txn.status?.toUpperCase() || 'COMPLETED'}
                          </span>
                        </td>
                        <td className="p-4 text-right font-bold text-sm">
                          <span className={isCredit ? 'text-green-600' : 'text-gray-900'}>
                             {isCredit ? '+' : '-'} ₹{parseFloat(txn.amount).toFixed(2)}
                          </span>
                          {txn.closingBalance && (
                            <p className="text-xs text-gray-400 mt-1 font-medium">Bal: ₹{parseFloat(txn.closingBalance).toFixed(2)}</p>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <TransactionModal 
        isOpen={isTxnModalOpen} 
        onClose={() => setIsTxnModalOpen(false)} 
        transaction={selectedTransaction} 
      />
      
      <AepsReceiptModal 
        isOpen={isAepsModalOpen} 
        onClose={() => setIsAepsModalOpen(false)} 
        transaction={selectedTransaction}
        user={user}
      />
    </div>
  );
};

export default Reports;
