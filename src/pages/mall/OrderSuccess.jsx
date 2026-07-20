import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, Home } from 'lucide-react';
import Confetti from 'react-confetti';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderId, paymentMethod } = location.state || {};

  useEffect(() => {
    if (!orderId) {
      navigate('/store');
    }
  }, [orderId, navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 relative overflow-hidden">
      <Confetti
        width={window.innerWidth}
        height={window.innerHeight}
        recycle={false}
        numberOfPieces={400}
        gravity={0.15}
      />

      <div className="bg-white rounded-3xl shadow-xl max-w-lg w-full p-8 text-center relative z-10 animate-fade-in-up border border-gray-100">
        
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
          <CheckCircle size={48} className="text-green-600" />
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Order Confirmed!</h1>
        <p className="text-gray-500 text-lg mb-8">Thank you for your purchase. Your order has been successfully placed and is being processed.</p>

        <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100 text-left">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
            <span className="text-gray-500 font-medium">Order ID</span>
            <span className="font-mono font-bold text-gray-900">#{orderId?.substring(0, 8) || 'SUCCESS'}</span>
          </div>
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
            <span className="text-gray-500 font-medium">Payment Method</span>
            <span className="font-bold text-gray-900 uppercase">{paymentMethod || 'ONLINE'}</span>
          </div>
          <div className="flex items-center gap-3 mt-4 text-blue-700 bg-blue-50 p-3 rounded-xl border border-blue-100">
            <Package size={20} />
            <span className="text-sm font-medium">You will receive an email confirmation shortly.</span>
          </div>
        </div>

        <div className="space-y-3">
          {/* Using Link to go to Store, then open Orders Slide-over. We can just link to /store and let the user click orders */}
          <Link 
            to="/store"
            className="w-full bg-gray-900 text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-black transition shadow-lg shadow-gray-200 flex items-center justify-center gap-2"
          >
            Track Order / History <ArrowRight size={20} />
          </Link>
          <Link 
            to="/"
            className="w-full bg-white text-gray-600 border-2 border-gray-200 px-6 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 hover:text-gray-900 transition flex items-center justify-center gap-2"
          >
            <Home size={20} /> Return to Dashboard
          </Link>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(40px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .animate-fade-in-up { animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}} />
    </div>
  );
};

export default OrderSuccess;
