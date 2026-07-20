import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Download, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import config from '../config';

const Wallet = () => {
  const { user, login } = useAuth(); // login is used to update the user context with new balance
  const [amount, setAmount] = useState('');
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  // --- Offline Payment States ---
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [offlineLoading, setOfflineLoading] = useState(false);
  const [offlineAmount, setOfflineAmount] = useState('');
  const [utr, setUtr] = useState('');
  const [details, setDetails] = useState('');
  const [screenshotBase64, setScreenshotBase64] = useState(null);
  const [screenshotName, setScreenshotName] = useState('');
  const [screenshotType, setScreenshotType] = useState('');
  const [qrCode, setQrCode] = useState(null);

  useEffect(() => {
    if (showOfflineModal && !qrCode) {
      fetch(`${BASE_URL}/api/config/app-settings`, { headers: getHeaders() })
        .then(res => res.json())
        .then(data => {
          if (data.success && data.data?.contact?.walletQrCode) {
            setQrCode(data.data.contact.walletQrCode);
          }
        })
        .catch(err => console.error("Failed to fetch QR", err));
    }
  }, [showOfflineModal]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setScreenshotName(file.name);
      setScreenshotType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshotBase64(reader.result); // contains data:image/...;base64,
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOfflineSubmit = async () => {
    if (!offlineAmount || isNaN(offlineAmount) || Number(offlineAmount) < 10) {
      return toast.error("Please enter a valid amount (minimum ₹10)");
    }
    if (!utr.trim()) {
      return toast.error("Please enter the Bank UTR number");
    }
    if (!screenshotBase64) {
      return toast.error("Please upload a payment screenshot");
    }

    setOfflineLoading(true);
    try {
      // 1. Upload screenshot
      const uploadRes = await fetch(`${BASE_URL}/api/upload/cloudinary-base64`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          file: screenshotBase64,
          fileName: screenshotName || 'offline_request.jpg',
          mimeType: screenshotType || 'image/jpeg'
        })
      });
      const uploadData = await uploadRes.json();
      
      let screenshotUrl = null;
      if (uploadData.success) {
        screenshotUrl = uploadData.secure_url;
      } else {
        throw new Error(uploadData.message || "Failed to upload screenshot");
      }

      // 2. Submit Offline Request
      const payload = {
        requestType: "WALLET_LOAD",
        amount: Number(offlineAmount),
        details: details.trim(),
        utr: utr.trim(),
        screenshotUrl: screenshotUrl
      };

      const reqRes = await fetch(`${BASE_URL}/api/wallet/offline-request`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(payload)
      });
      const reqData = await reqRes.json();

      if (reqData.success !== false) {
        toast.success("Offline request submitted successfully. Admin will process it shortly.");
        setShowOfflineModal(false);
        setOfflineAmount('');
        setUtr('');
        setDetails('');
        setScreenshotBase64(null);
      } else {
        throw new Error(reqData.message || "Failed to submit request");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Failed to submit offline request");
    } finally {
      setOfflineLoading(false);
    }
  };

  // CHANGE THIS TO YOUR BACKEND URL
  const BASE_URL = config.API_URL;

  // Helper to get headers with token
  const getHeaders = () => {
    const token = localStorage.getItem('TharBnk_token');
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    };
  };

  // 1. Fetch Wallet Data (Balance & Transactions)
  useEffect(() => {
    fetchWalletData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const userData = localStorage.getItem('TharBnk_user');
  const fetchWalletData = async () => {
    setLoading(true);
    try {
      // --- API 1: Get Wallet Balance ---
      const balanceRes = await fetch(`${BASE_URL}/api/wallet/balance`, {
        method: 'GET',
        headers: getHeaders(),
        body: JSON.stringify(userData.id)
      });
      const balanceData = await balanceRes.json();

      if (balanceData.success) {
        // Update the global user context with the new balance
        // We merge the existing user object with the new walletBalance
        const updatedUser = { ...user, walletBalance: balanceData.data.balance };
        login(updatedUser, localStorage.getItem('TharBnk_token'));
      }

      // --- API 2: Get Transactions ---
      const txnRes = await fetch(`${BASE_URL}/api/wallet/transactions`, {
        method: 'GET',
        headers: getHeaders(),
        body: JSON.stringify(userData.id)
      });
      const txnData = await txnRes.json();

      if (txnData.success && txnData.data && txnData.data.transactions) {
        setTransactions(txnData.data.transactions || []);
      }

    } catch (error) {
      console.error("Error fetching wallet data:", error);
      // Optional: alert("Failed to load wallet details");
    } finally {
      setLoading(false);
    }
  };

  // 2. Handle Add Money using Razorpay
  const handleAddMoney = async () => {
    if (!amount || amount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    setProcessing(true);
    try {
      // Step 1: Create Order
      const response = await fetch(`${BASE_URL}/api/wallet/create-topup-order`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ amount: Number(amount), paymentMethod: 'RAZORPAY' })
      });
      const resData = await response.json();

      if (!resData.success) {
        toast.error(resData.message || "Failed to create order");
        setProcessing(false);
        return;
      }

      const { orderId, currency, razorpayKey, txnReference } = resData.data;

      // Step 2: Initialize Razorpay Options
      const options = {
        key: razorpayKey || "rzp_test_dummykey", // Fallback key
        amount: Number(amount) * 100,
        currency: currency,
        name: "TharBnk",
        description: "Wallet Topup",
        order_id: orderId,
        handler: async function (response) {
          // Step 3: Verify Payment
          try {
            const verifyRes = await fetch(`${BASE_URL}/api/wallet/verify-payment`, {
              method: 'POST',
              headers: getHeaders(),
              body: JSON.stringify({
                txnReference: txnReference,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
                paymentMethod: 'RAZORPAY'
              })
            });
            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              toast.success("Wallet Topup Successful!");
              setAmount('');
              fetchWalletData();
            } else {
              toast.error(verifyData.message || "Payment Verification Failed");
              fetchWalletData();
            }
          } catch (err) {
            toast.error("Verification failed due to network error");
          }
        },
        prefill: {
          name: user?.firstName ? `${user.firstName} ${user.lastName}` : "User",
          email: user?.email || "",
          contact: user?.mobile || ""
        },
        theme: {
          color: "#2563eb"
        }
      };

      // Load Razorpay Script if not loaded
      if (!window.Razorpay) {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => {
          const rzp = new window.Razorpay(options);
          rzp.on('payment.failed', function (response) {
            toast.error("Payment Failed");
          });
          rzp.open();
        };
        document.body.appendChild(script);
      } else {
        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function (response) {
          toast.error("Payment Failed");
        });
        rzp.open();
      }

    } catch (error) {
      console.error(error);
      toast.error("Network error. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Wallet Management</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Add Money Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-2xl p-6 text-white shadow-lg">
              <p className="opacity-80 text-sm mb-1">Total Available Balance</p>
              {/* Safety check for undefined walletBalance */}
              <h2 className="text-4xl font-bold">₹ {(user?.walletBalance || 0).toLocaleString()}</h2>
              <div className="mt-4 pt-4 border-t border-white/20 text-xs opacity-70 flex justify-between items-center">
                <span>Wallet ID: {user?.memberId || "N/A"}</span>
                <button onClick={fetchWalletData} className="hover:text-white underline">Refresh</button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-700 mb-4">Add Money</h3>
              <div className="relative mb-4">
                <span className="absolute left-3 top-3 text-gray-500 font-bold">₹</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 ring-blue-500 outline-none"
                  placeholder="Enter Amount"
                />
              </div>
              <div className="flex gap-2 mb-4">
                {[500, 1000, 2000].map(val => (
                  <button key={val} onClick={() => setAmount(val)} className="px-3 py-1 text-xs border rounded-full hover:bg-gray-50">
                    +₹{val}
                  </button>
                ))}
              </div>
              <button
                onClick={handleAddMoney}
                disabled={processing}
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition flex justify-center items-center gap-2 disabled:opacity-70 mb-4"
              >
                {processing ? <Loader2 className="animate-spin" size={20} /> : "Proceed to Pay"}
              </button>
              
              <div className="relative flex items-center py-2 mb-4">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">OR</span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              <button
                onClick={() => setShowOfflineModal(true)}
                className="w-full bg-indigo-50 text-indigo-700 border border-indigo-200 border-dashed font-semibold py-3 rounded-lg hover:bg-indigo-100 transition flex justify-center items-center gap-2"
              >
                Offline Load Money
              </button>
            </div>
          </div>

          {/* Transaction History */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden min-h-[400px]">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-800">Transaction History</h3>
                <button className="text-blue-600 flex items-center gap-2 text-sm font-medium hover:underline">
                  <Download size={16} /> Export Statement
                </button>
              </div>

              <div className="overflow-x-auto">
                {loading ? (
                  <div className="flex justify-center items-center h-48 text-gray-500 gap-2">
                    <Loader2 className="animate-spin" /> Loading transactions...
                  </div>
                ) : transactions.length === 0 ? (
                  <div className="text-center py-10 text-gray-500 text-sm">
                    No transactions found.
                  </div>
                ) : (
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-gray-500">
                      <tr>
                        <th className="p-4 font-medium">Txn ID</th>
                        <th className="p-4 font-medium">Service</th>
                        <th className="p-4 font-medium">Date</th>
                        <th className="p-4 font-medium text-right">Amount</th>
                        <th className="p-4 font-medium text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {transactions.map((tx, index) => (
                        <tr key={tx._id || index} className="hover:bg-gray-50">
                          <td className="p-4 font-mono text-gray-500 text-xs">{tx.reference || tx._id || "N/A"}</td>
                          <td className="p-4">
                            <div className="font-medium text-gray-800">{tx.service || "Wallet Transfer"}</div>
                            <div className="text-xs text-gray-400">{tx.operator || tx.description || "General"}</div>
                          </td>
                          <td className="p-4 text-gray-500 text-xs">
                            {tx.createdAt ? new Date(tx.createdAt).toLocaleDateString() : "N/A"}
                          </td>
                          <td className={`p-4 text-right font-bold ${tx.walletTransactionType === 'credit' ? 'text-green-600' : 'text-gray-800'}`}>
                            {tx.walletTransactionType === 'credit' ? '+' : '-'} ₹{tx.amount}
                          </td>
                          <td className="p-4 text-center">
                            <span className={`px-2 py-1 rounded-full text-xs font-bold border ${(tx.status === 'SUCCESS' || tx.status === 'Success') ? 'bg-green-100 text-green-700 border-green-200' :
                              (tx.status === 'FAILED') ? 'bg-red-100 text-red-700 border-red-200' :
                                'bg-yellow-100 text-yellow-700 border-yellow-200'
                              }`}>
                              {tx.status || "Pending"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Offline Request Modal */}
      {showOfflineModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="text-xl font-bold text-gray-800">Offline Load Money</h3>
              <button onClick={() => setShowOfflineModal(false)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1 space-y-5">
              <div className="bg-blue-50 text-blue-800 text-sm p-3 rounded-lg flex gap-2">
                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                <span>If online payment is unavailable, you can raise a manual request. Admin will process it shortly.</span>
              </div>
              
              {qrCode && (
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col items-center">
                  <p className="font-bold text-gray-700 mb-2">Scan to Pay</p>
                  <img src={qrCode} alt="QR Code" className="w-40 h-40 object-contain bg-white p-2 rounded-lg border shadow-sm" />
                  <p className="text-xs text-gray-500 mt-2 text-center">Please pay to the QR code above and upload the screenshot below.</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Amount (₹)</label>
                <input type="number" value={offlineAmount} onChange={e => setOfflineAmount(e.target.value)} placeholder="Enter amount" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Bank UTR Number</label>
                <input type="text" value={utr} onChange={e => setUtr(e.target.value)} placeholder="Enter 12-digit UTR number" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Details / Remarks (Optional)</label>
                <textarea value={details} onChange={e => setDetails(e.target.value)} placeholder="Enter any additional remarks" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none resize-none" rows="2" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Payment Screenshot</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:bg-gray-50 cursor-pointer relative transition-colors">
                  <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  {screenshotBase64 ? (
                    <div className="flex items-center justify-center gap-2 text-green-600 font-medium truncate">
                      <svg className="w-6 h-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      <span className="truncate">{screenshotName || 'Screenshot selected'}</span>
                    </div>
                  ) : (
                    <div className="text-gray-500 text-sm">
                      <svg className="w-8 h-8 mx-auto text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      Click to browse or drag and drop
                    </div>
                  )}
                </div>
              </div>

            </div>
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <button
                onClick={handleOfflineSubmit}
                disabled={offlineLoading}
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors flex justify-center items-center gap-2 disabled:opacity-70"
              >
                {offlineLoading ? <Loader2 className="animate-spin" size={20} /> : "Submit Request"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Wallet;