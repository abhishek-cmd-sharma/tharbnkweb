import React, { useState } from 'react';
import { ChevronRight, ChevronDown, FileText, Home, Search, Calendar, FileType, CheckCircle, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ComplaintDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('tracking'); // 'registration', 'tracking', 'description', 'search'

  // Tracking State
  const [trackingId, setTrackingId] = useState('');
  const [trackingStatus, setTrackingStatus] = useState(null);

  // Registration State
  const [regType, setRegType] = useState('Transaction');
  const [regSearchBy, setRegSearchBy] = useState('txnId'); // 'txnId' or 'mobile'
  const [regTxnId, setRegTxnId] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regDateFrom, setRegDateFrom] = useState('');
  const [regDateTo, setRegDateTo] = useState('');
  const [regDisposition, setRegDisposition] = useState('');
  const [regDescription, setRegDescription] = useState('');
  const [regSuccess, setRegSuccess] = useState(null);

  // Search State
  const [searchBy, setSearchBy] = useState('txnId');
  const [searchTxnId, setSearchTxnId] = useState('');
  const [searchMobile, setSearchMobile] = useState('');
  const [searchDateFrom, setSearchDateFrom] = useState('');
  const [searchDateTo, setSearchDateTo] = useState('');
  const [searchOtp, setSearchOtp] = useState('');
  const [showOtpField, setShowOtpField] = useState(false);
  const [searchResults, setSearchResults] = useState(null);

  // Handlers
  const handleCheckStatus = () => {
    if (trackingId.trim() !== '') {
      setTrackingStatus('SUCCESS');
    }
  };

  const handleRegisterComplaint = (e) => {
    e.preventDefault();
    // Mock API call
    setTimeout(() => {
      setRegSuccess({
        complaintAssigned: 'CC AVENUE',
        complaintId: 'COMP' + Math.floor(Math.random() * 100000000)
      });
    }, 1000);
  };

  const handleSearchTransaction = (e) => {
    e.preventDefault();
    if (searchBy === 'mobile' && !showOtpField) {
      // Step 1: Send OTP
      setShowOtpField(true);
      return;
    }
    
    // Step 2: Search (mock)
    setTimeout(() => {
      setSearchResults({
        agentId: 'AGT982347',
        amount: '1200.00',
        billerName: 'Airtel Postpaid',
        txnDate: '2026-06-20',
        txnReferenceId: searchTxnId || 'TXN' + Math.floor(Math.random() * 1000000),
        txnStatus: 'SUCCESS'
      });
    }, 1000);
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
              <span 
                className={`cursor-pointer transition-colors ${activeTab === 'registration' ? 'font-bold text-black' : 'hover:text-black'}`}
                onClick={() => setActiveTab('registration')}
              >
                Complaint Registration
              </span>
              <span 
                className={`cursor-pointer transition-colors ${activeTab === 'tracking' ? 'font-bold text-black' : 'hover:text-black'}`}
                onClick={() => setActiveTab('tracking')}
              >
                Complaint Tracking
              </span>
              <span 
                className={`cursor-pointer transition-colors ${activeTab === 'description' ? 'font-bold text-black' : 'hover:text-black'}`}
                onClick={() => setActiveTab('description')}
              >
                Description content
              </span>
              <span 
                className={`cursor-pointer transition-colors ${activeTab === 'search' ? 'font-bold text-black' : 'hover:text-black'}`}
                onClick={() => setActiveTab('search')}
              >
                Search Transaction
              </span>
            </div>
          </div>
          
          <div className="p-4 mt-4 hover:bg-[#68B6E8] cursor-pointer flex items-center gap-3 transition-colors" onClick={() => navigate('/dashboard')}>
            <Home size={16} />
            <span>Dashboard</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-10 bg-slate-50">
          
          {/* View: Complaint Tracking */}
          {activeTab === 'tracking' && (
            <div>
              <h2 className="text-[#E74C3C] text-xl font-bold mb-8">Check Complaint Status</h2>
              
              {trackingStatus === null ? (
                <div className="max-w-md bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                  <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">Complaint ID</label>
                  <input 
                    type="text" 
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    placeholder="Enter Complaint ID"
                    className="w-full p-3 border-2 border-blue-600 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-600 text-slate-800 font-medium mb-6 transition-all"
                  />
                  <button 
                    onClick={handleCheckStatus}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-sm transition-colors w-full"
                  >
                    Okay
                  </button>
                </div>
              ) : (
                <div className="max-w-md bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                   <div className="flex items-center gap-2 mb-6">
                      <CheckCircle className="text-green-500" size={24} />
                      <h3 className="text-lg font-bold text-slate-800">Your complaint Status SUCCESS</h3>
                   </div>
                   
                   <div className="space-y-4 mb-8 text-slate-800 bg-slate-50 p-4 rounded-lg">
                     <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-500">ComplaintAssigned</span>
                        <span className="font-bold text-sm">CC AVENUE</span>
                     </div>
                     <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-500">ComplaintId</span>
                        <span className="font-bold text-sm">{trackingId}</span>
                     </div>
                     <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-500">ComplaintStatus</span>
                        <span className="font-bold text-sm text-green-600">SUCCESS</span>
                     </div>
                   </div>

                   <button 
                     onClick={() => { setTrackingStatus(null); setTrackingId(''); }}
                     className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-sm transition-colors w-full"
                   >
                     Okay
                   </button>
                </div>
              )}
            </div>
          )}

          {/* View: Complaint Registration */}
          {activeTab === 'registration' && (
            <div>
              <h2 className="text-[#E74C3C] text-xl font-bold mb-8">Complaint Registration</h2>
              
              {!regSuccess ? (
                <form onSubmit={handleRegisterComplaint} className="max-w-2xl bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                  
                  <div className="mb-6">
                    <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">Type of Complaint</label>
                    <input 
                      type="text" 
                      value={regType}
                      onChange={(e) => setRegType(e.target.value)}
                      className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-medium transition-all"
                    />
                  </div>

                  <div className="mb-6">
                    <label className="block text-slate-700 font-bold mb-3 text-sm uppercase">Search Transaction By</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="radio" 
                          checked={regSearchBy === 'txnId'} 
                          onChange={() => setRegSearchBy('txnId')} 
                          className="w-4 h-4 text-blue-600"
                        />
                        <span className="text-sm font-medium">B-Connect Transaction ID</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="radio" 
                          checked={regSearchBy === 'mobile'} 
                          onChange={() => setRegSearchBy('mobile')} 
                          className="w-4 h-4 text-blue-600"
                        />
                        <span className="text-sm font-medium">Mobile Number & Date Range</span>
                      </label>
                    </div>
                  </div>

                  {regSearchBy === 'txnId' ? (
                    <div className="mb-6">
                      <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">Transaction ID</label>
                      <input 
                        type="text" 
                        value={regTxnId}
                        onChange={(e) => setRegTxnId(e.target.value)}
                        placeholder="e.g. CC0125170168739"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-medium transition-all"
                      />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div>
                        <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">Mobile Number</label>
                        <input 
                          type="text" 
                          value={regMobile}
                          onChange={(e) => setRegMobile(e.target.value)}
                          className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-medium transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">Start Date</label>
                        <input 
                          type="date" 
                          value={regDateFrom}
                          onChange={(e) => setRegDateFrom(e.target.value)}
                          className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-medium transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">End Date</label>
                        <input 
                          type="date" 
                          value={regDateTo}
                          onChange={(e) => setRegDateTo(e.target.value)}
                          className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-medium transition-all"
                        />
                      </div>
                    </div>
                  )}

                  <div className="mb-6">
                    <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">Complaint Disposition</label>
                    <select 
                      value={regDisposition}
                      onChange={(e) => setRegDisposition(e.target.value)}
                      className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-medium transition-all bg-white"
                    >
                      <option value="">-- Select Disposition --</option>
                      <option value="success_not_received">Transaction Successful, Amount Debited but services not received</option>
                      <option value="success_disconnected">Transaction Successful, Amount Debited but Service Disconnected</option>
                      <option value="late_surcharge">Transaction Successful, Amount Debited but Late Payment Surcharge Charges add in next bill</option>
                      <option value="wrong_account">Erroneously paid in wrong account</option>
                      <option value="duplicate">Duplicate Payment</option>
                      <option value="wrong_amount">Erroneously paid the wrong amount</option>
                      <option value="delay_info">Payment information not received from Biller or Delay</option>
                      <option value="not_adjusted">Bill Paid but Amount not adjusted or still showing due amount</option>
                    </select>
                  </div>

                  <div className="mb-8">
                    <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">Complaint Description</label>
                    <textarea 
                      value={regDescription}
                      onChange={(e) => setRegDescription(e.target.value)}
                      rows="4"
                      className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-medium transition-all"
                      placeholder="Provide additional details..."
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-sm transition-colors w-full"
                  >
                    Register Complaint
                  </button>
                </form>
              ) : (
                <div className="max-w-md bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                   <div className="flex items-center gap-2 mb-6">
                      <CheckCircle className="text-green-500" size={24} />
                      <h3 className="text-lg font-bold text-slate-800">Complaint Registered Successfully</h3>
                   </div>
                   
                   <div className="space-y-4 mb-8 text-slate-800 bg-slate-50 p-4 rounded-lg">
                     <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-500">Complaint Assigned To</span>
                        <span className="font-bold text-sm">{regSuccess.complaintAssigned}</span>
                     </div>
                     <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-500">Complaint ID</span>
                        <span className="font-bold text-sm text-blue-600">{regSuccess.complaintId}</span>
                     </div>
                   </div>

                   <button 
                     onClick={() => { setRegSuccess(null); }}
                     className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-sm transition-colors w-full"
                   >
                     Okay
                   </button>
                </div>
              )}
            </div>
          )}

          {/* View: Search Transaction */}
          {activeTab === 'search' && (
            <div>
              <h2 className="text-[#E74C3C] text-xl font-bold mb-8">Search Transaction</h2>
              
              {!searchResults ? (
                <form onSubmit={handleSearchTransaction} className="max-w-2xl bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                  <div className="mb-6">
                    <label className="block text-slate-700 font-bold mb-3 text-sm uppercase">Search By</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="radio" 
                          checked={searchBy === 'txnId'} 
                          onChange={() => { setSearchBy('txnId'); setShowOtpField(false); }} 
                          className="w-4 h-4 text-blue-600"
                        />
                        <span className="text-sm font-medium">BBPS Transaction Ref ID</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="radio" 
                          checked={searchBy === 'mobile'} 
                          onChange={() => setSearchBy('mobile')} 
                          className="w-4 h-4 text-blue-600"
                        />
                        <span className="text-sm font-medium">Mobile Number & Date Range</span>
                      </label>
                    </div>
                  </div>

                  {searchBy === 'txnId' ? (
                    <div className="mb-8">
                      <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">Transaction ID</label>
                      <input 
                        type="text" 
                        value={searchTxnId}
                        onChange={(e) => setSearchTxnId(e.target.value)}
                        placeholder="e.g. CC0125170168739"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-medium transition-all"
                      />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div>
                        <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">Mobile Number</label>
                        <input 
                          type="text" 
                          value={searchMobile}
                          onChange={(e) => setSearchMobile(e.target.value)}
                          className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-medium transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">Start Date</label>
                        <input 
                          type="date" 
                          value={searchDateFrom}
                          onChange={(e) => setSearchDateFrom(e.target.value)}
                          className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-medium transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-700 font-bold mb-2 text-sm uppercase">End Date</label>
                        <input 
                          type="date" 
                          value={searchDateTo}
                          onChange={(e) => setSearchDateTo(e.target.value)}
                          className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-medium transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {showOtpField && searchBy === 'mobile' && (
                    <div className="mb-8 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                      <label className="block text-blue-900 font-bold mb-2 text-sm uppercase">Enter OTP</label>
                      <p className="text-xs text-blue-700 mb-3">An OTP has been sent to your mobile number.</p>
                      <input 
                        type="text" 
                        value={searchOtp}
                        onChange={(e) => setSearchOtp(e.target.value)}
                        placeholder="Enter 6-digit OTP"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:border-blue-600 text-slate-800 font-bold tracking-widest text-center transition-all"
                      />
                    </div>
                  )}

                  <button 
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-sm transition-colors w-full"
                  >
                    {showOtpField || searchBy === 'txnId' ? 'Search Transaction' : 'Send OTP & Search'}
                  </button>
                </form>
              ) : (
                <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                   <div className="flex items-center gap-2 mb-6">
                      <CheckCircle className="text-green-500" size={24} />
                      <h3 className="text-lg font-bold text-slate-800">Transaction Details Found</h3>
                   </div>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 mb-8 text-slate-800 bg-slate-50 p-6 rounded-lg">
                     <div className="flex flex-col">
                        <span className="font-bold text-xs text-slate-500 uppercase mb-1">Agent ID</span>
                        <span className="font-bold text-base">{searchResults.agentId}</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="font-bold text-xs text-slate-500 uppercase mb-1">Amount</span>
                        <span className="font-bold text-base text-blue-600">₹{searchResults.amount}</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="font-bold text-xs text-slate-500 uppercase mb-1">Biller Name</span>
                        <span className="font-bold text-base">{searchResults.billerName}</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="font-bold text-xs text-slate-500 uppercase mb-1">Transaction Date</span>
                        <span className="font-bold text-base">{searchResults.txnDate}</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="font-bold text-xs text-slate-500 uppercase mb-1">Reference ID</span>
                        <span className="font-bold text-base">{searchResults.txnReferenceId}</span>
                     </div>
                     <div className="flex flex-col">
                        <span className="font-bold text-xs text-slate-500 uppercase mb-1">Status</span>
                        <span className="font-bold text-base text-green-600">{searchResults.txnStatus}</span>
                     </div>
                   </div>

                   <button 
                     onClick={() => { setSearchResults(null); setShowOtpField(false); setSearchOtp(''); }}
                     className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-sm transition-colors w-full md:w-auto"
                   >
                     Search Again
                   </button>
                </div>
              )}
            </div>
          )}

          {/* View: Description content */}
          {activeTab === 'description' && (
            <div>
              <h2 className="text-[#E74C3C] text-xl font-bold mb-8">Description Content</h2>
              <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                <div className="flex flex-col items-center justify-center py-10 text-slate-400">
                  <FileType size={48} className="mb-4 text-slate-300" />
                  <p className="text-lg font-medium text-slate-600">Description content is currently unavailable.</p>
                  <p className="text-sm mt-2">This section can be populated with specific content or FAQs later.</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ComplaintDashboard;
