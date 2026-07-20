import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, Wallet, Truck, ArrowLeft, CheckCircle, Loader2 } from 'lucide-react';
import apiService from '../../services/apiService';
import toast from 'react-hot-toast';

const PaymentMethod = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartTotal, allowedPaymentMethods, addressId, address } = location.state || {};

  const [selectedMethod, setSelectedMethod] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);

  useEffect(() => {
    if (!cartTotal || !addressId) {
      navigate('/store');
    }
  }, [cartTotal, addressId, navigate]);

  const handlePlaceOrder = async () => {
    if (!selectedMethod) return toast.error('Please select a payment method');

    setPlacingOrder(true);
    try {
      const res = await apiService.post('/api/myorders', {
        paymentMethod: selectedMethod,
        addressId: addressId
      });
      
      navigate('/store/success', { 
        replace: true,
        state: { 
          orderId: res.orderId || 'SUCCESS',
          paymentMethod: selectedMethod 
        } 
      });
    } catch (err) {
      toast.error(err?.message || 'Failed to place order');
    } finally {
      setPlacingOrder(false);
    }
  };

  const ALL_METHODS = [
    { id: 'WALLET', icon: <Wallet size={28} className="text-orange-500"/>, title: 'Pay with Wallet', desc: 'Deduct from your main balance', color: 'orange' },
    { id: 'ONLINE', icon: <CreditCard size={28} className="text-blue-600"/>, title: 'Pay Online', desc: 'Credit/Debit Card, UPI, Net Banking', color: 'blue' },
    { id: 'COD', icon: <Truck size={28} className="text-green-500"/>, title: 'Cash on Delivery', desc: 'Pay when you receive the order', color: 'green' }
  ];

  const methodsToDisplay = allowedPaymentMethods && Array.isArray(allowedPaymentMethods) && allowedPaymentMethods.length > 0
    ? ALL_METHODS.filter(m => allowedPaymentMethods.includes(m.id))
    : ALL_METHODS;

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-blue-800 text-white p-6 shadow-md flex items-center justify-between">
        <div className="max-w-3xl mx-auto w-full flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="hover:bg-blue-700 p-2 rounded-full transition">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold">Select Payment Method</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-4 mt-6">
        
        {/* Order Summary & Address Summary */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
           <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-3">Delivery To</h2>
           {address && (
             <div className="text-gray-600">
               <p className="font-bold text-gray-800">{address.fullName}</p>
               <p className="mt-1 text-sm">{address.addressLine1}</p>
               <p className="text-sm">{address.city}, {address.state} - {address.pincode}</p>
             </div>
           )}
           <div className="mt-6 flex justify-between items-center bg-blue-50 p-4 rounded-xl border border-blue-100">
             <span className="text-blue-800 font-medium">Total Amount Payable</span>
             <span className="text-2xl font-extrabold text-blue-900">₹{cartTotal?.toFixed(2)}</span>
           </div>
        </div>

        <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">Payment Options</h2>
        
        <div className="space-y-4">
          {methodsToDisplay.map(method => (
            <div 
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`p-6 rounded-2xl border-2 cursor-pointer flex items-center gap-5 transition ${selectedMethod === method.id ? 'border-blue-600 bg-blue-50/50 shadow-md transform -translate-y-1' : 'border-gray-200 bg-white hover:border-gray-300'}`}
            >
              <div className={`w-14 h-14 rounded-full bg-${method.color}-50 flex items-center justify-center shrink-0`}>
                {method.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 text-lg">{method.title}</h4>
                <p className="text-gray-500 mt-1">{method.desc}</p>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedMethod === method.id ? 'border-blue-600' : 'border-gray-300'}`}>
                {selectedMethod === method.id && <div className="w-3 h-3 bg-blue-600 rounded-full"></div>}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-blue-50 p-5 rounded-xl flex gap-3 text-blue-800 border border-blue-100">
          <CheckCircle size={24} className="shrink-0 mt-0.5" />
          <p className="font-medium text-sm leading-relaxed">
            Please review your order total before proceeding. You will receive an invoice on your registered email once the payment is confirmed.
          </p>
        </div>
      </div>

      {/* Footer Sticky */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)] z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
           <div className="hidden sm:block">
             <p className="text-gray-500 text-sm font-medium">Payable Amount</p>
             <p className="text-2xl font-extrabold text-gray-900">₹{cartTotal?.toFixed(2)}</p>
           </div>
           <button 
             onClick={handlePlaceOrder}
             disabled={!selectedMethod || placingOrder}
             className="bg-green-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition disabled:opacity-50 w-full sm:w-auto shadow-lg flex-1 sm:flex-none flex items-center justify-center gap-2"
           >
             {placingOrder ? <><Loader2 className="animate-spin" /> Processing...</> : 'Place Order Securely'}
           </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;
