import React, { useState, useEffect } from 'react';
import ServiceIcon from '../../components/ServiceIcon';
import { Loader2, Search, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import apiService from '../../services/apiService';

const BillPaymentPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchBillsServices = async () => {
      try {
        const result = await apiService.get('/api/service/list');
        
        if (result.success) {
          const apiData = result.data;
          let allServices = [];
          
          if (Array.isArray(apiData)) {
            allServices = apiData;
          } else {
            // If it's an object grouped by category
            if (apiData['Bills']) {
               allServices = apiData['Bills'];
            } else {
               // Flatten all services just in case
               Object.values(apiData).forEach(arr => {
                  allServices = [...allServices, ...arr];
               });
            }
          }

          // Filter only Bills category
          const billServices = allServices.filter(s => 
            s.category === 'Bills'
          );
          setServices(billServices);
        }
      } catch (error) {
        console.error("Failed to fetch bill services", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBillsServices();
  }, []);

  const filteredServices = services.filter(service => 
    service.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      
      <div className="max-w-5xl mx-auto px-4 py-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <img src="/assets/billavenue/B_mnemonic_PNG.png" alt="B" className="h-[35px]" />
              <span className="text-[10px] font-bold text-blue-900 mt-0.5 leading-none tracking-tight">BillPay</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-4">
                All Bill Payments
              </h1>
              <p className="text-gray-500 font-medium mt-1">Select a biller category to proceed</p>
            </div>
          </div>
          
          <div className="flex items-center w-full md:w-auto gap-4 justify-between md:justify-end">
            <Link 
              to="/ComplaintDashboard" 
              className="flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2.5 rounded-lg font-bold text-sm hover:bg-blue-100 transition-colors"
            >
              <FileText size={16} />
              <span className="hidden sm:inline">Track Complaint</span>
            </Link>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search billers..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 ring-blue-100 text-sm shadow-sm"
              />
            </div>
            <img src="/assets/billavenue/Bharat_Connect_Primary_Logo_PNG.png" alt="Bharat Connect" className="h-[35px] object-contain hidden lg:block" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm min-h-[400px]">
          {loading ? (
            <div className="flex justify-center items-center h-64">
               <Loader2 className="animate-spin text-blue-600" size={40} />
            </div>
          ) : filteredServices.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-8 gap-x-4">
              {filteredServices.map((service) => (
                <ServiceIcon key={service._id} service={service} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
               <p className="text-gray-400 text-lg">No bill services found.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default BillPaymentPage;