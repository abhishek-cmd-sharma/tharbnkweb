import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Plus, ArrowLeft } from 'lucide-react';
import apiService from '../../services/apiService';
import toast from 'react-hot-toast';

const Address = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartTotal, allowedPaymentMethods } = location.state || {};

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: '', phone: '', pincode: '', state: '', city: '', addressLine1: ''
  });

  useEffect(() => {
    if (!cartTotal) {
      navigate('/store');
      return;
    }
    fetchAddresses();
  }, [cartTotal, navigate]);

  const fetchAddresses = async () => {
    try {
      const res = await apiService.get('/api/address');
      if (res && res.address) {
        setAddresses([res.address]);
        setSelectedAddressId(res.address._id);
      }
    } catch (err) {
      console.error("Failed to fetch addresses");
    }
  };

  const saveNewAddress = async () => {
    if (!newAddress.fullName || !newAddress.phone || !newAddress.pincode || !newAddress.addressLine1) {
      return toast.error('Please fill required fields');
    }
    try {
      await apiService.post('/api/address', newAddress);
      toast.success('Address saved');
      setShowAddAddress(false);
      fetchAddresses();
    } catch (err) {
      toast.error('Failed to save address');
    }
  };

  const handleContinue = () => {
    if (!selectedAddressId) {
      return toast.error("Please select a delivery address");
    }
    const selectedAddress = addresses.find(a => a._id === selectedAddressId);
    navigate('/store/payment', { 
      state: { 
        cartTotal, 
        allowedPaymentMethods, 
        addressId: selectedAddressId,
        address: selectedAddress
      } 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-blue-800 text-white p-6 shadow-md flex items-center justify-between">
        <div className="max-w-3xl mx-auto w-full flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="hover:bg-blue-700 p-2 rounded-full transition">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold">Select Delivery Address</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-4 mt-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-4 mb-4">Saved Addresses</h2>
          
          <div className="space-y-4">
            {showAddAddress ? (
              <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
                <h3 className="font-bold text-gray-800 mb-2">Add New Address</h3>
                <input type="text" placeholder="Full Name" className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500" value={newAddress.fullName} onChange={e => setNewAddress({...newAddress, fullName: e.target.value})} />
                <input type="text" placeholder="Phone Number" className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500" value={newAddress.phone} onChange={e => setNewAddress({...newAddress, phone: e.target.value})} />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Pincode" className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500" value={newAddress.pincode} onChange={e => setNewAddress({...newAddress, pincode: e.target.value})} />
                  <input type="text" placeholder="City" className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500" value={newAddress.city} onChange={e => setNewAddress({...newAddress, city: e.target.value})} />
                </div>
                <input type="text" placeholder="State" className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500" value={newAddress.state} onChange={e => setNewAddress({...newAddress, state: e.target.value})} />
                <textarea placeholder="Full Address (House No, Building, Street)" className="w-full p-3 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500 h-24 resize-none" value={newAddress.addressLine1} onChange={e => setNewAddress({...newAddress, addressLine1: e.target.value})}></textarea>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowAddAddress(false)} className="flex-1 py-3 font-bold text-gray-500 bg-gray-200 rounded-lg hover:bg-gray-300">Cancel</button>
                  <button onClick={saveNewAddress} className="flex-1 py-3 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700">Save Address</button>
                </div>
              </div>
            ) : (
              <>
                {addresses.length === 0 ? (
                  <div className="text-center py-10">
                    <MapPin size={48} className="mx-auto text-gray-300 mb-3" />
                    <p className="text-gray-500 font-medium">No saved addresses found</p>
                  </div>
                ) : (
                  addresses.map((addr) => (
                    <div 
                      key={addr._id} 
                      onClick={() => setSelectedAddressId(addr._id)}
                      className={`p-5 rounded-xl border-2 cursor-pointer transition ${selectedAddressId === addr._id ? 'border-blue-600 bg-blue-50/50' : 'border-gray-200 bg-white hover:border-gray-300'}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedAddressId === addr._id ? 'border-blue-600' : 'border-gray-300'}`}>
                          {selectedAddressId === addr._id && <div className="w-3 h-3 bg-blue-600 rounded-full"></div>}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                            {addr.fullName} <span className="bg-gray-200 text-gray-600 text-[10px] px-2 py-0.5 rounded uppercase tracking-wide">Home</span>
                          </h4>
                          <p className="text-gray-600 mt-2 leading-relaxed">{addr.addressLine1}</p>
                          <p className="text-gray-600 leading-relaxed">{addr.city}, {addr.state} - {addr.pincode}</p>
                          <p className="font-bold text-gray-800 mt-3">📞 {addr.phone}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
                
                {!showAddAddress && (
                  <button onClick={() => setShowAddAddress(true)} className="w-full flex items-center justify-center gap-2 py-5 bg-blue-50 border-2 border-dashed border-blue-300 rounded-xl text-blue-700 font-bold hover:bg-blue-100 hover:border-blue-400 transition mt-6">
                    <Plus size={20} /> Add a New Address
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer Sticky */}
      {!showAddAddress && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)] z-10">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
             <div className="hidden sm:block">
               <p className="text-gray-500 text-sm font-medium">Order Total</p>
               <p className="text-xl font-extrabold text-gray-900">₹{cartTotal?.toFixed(2)}</p>
             </div>
             <button 
               onClick={handleContinue}
               disabled={!selectedAddressId}
               className="bg-blue-600 text-white px-10 py-3.5 rounded-xl font-bold text-lg hover:bg-blue-700 transition disabled:opacity-50 w-full sm:w-auto shadow-lg shadow-blue-200"
             >
               Continue to Payment
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Address;
