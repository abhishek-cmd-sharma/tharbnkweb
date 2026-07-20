import { Link } from "react-router-dom";
import React from 'react';
import ServiceIcon from './ServiceIcon';
import { Pin } from 'lucide-react';

const ServiceSection = ({ title, services, isPinned, onPin }) => {
  // FIX: Use Array.isArray() to strictly check if it is a list
  if (!Array.isArray(services) || services.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
      <div className="flex justify-between items-center mb-5">
        {title.toLowerCase().includes('bill payments') ? (
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <img 
                 src="/assets/billavenue/B_mnemonic_PNG.png" 
                 alt="Bharat Connect" 
                 className="h-8 object-contain" 
              />
              <span style={{ fontSize: '0.6rem' }} className="font-bold text-[#0d3f8a] leading-none mt-1">Bill Pay</span>
            </div>
            <h3 className="font-bold text-gray-800 capitalize text-lg">{title}</h3>
          </div>
        ) : (
          <h3 className="font-bold text-gray-800 capitalize text-lg">{title}</h3>
        )}

        <div className="flex items-center gap-4">
          <button 
            onClick={onPin}
            className={`p-1.5 rounded-full transition-colors flex items-center justify-center ${isPinned ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100 text-gray-400 hover:text-gray-600'}`}
            title={isPinned ? "Unpin category" : "Pin to top"}
          >
             <Pin size={18} className={isPinned ? "fill-blue-600 -rotate-45" : "-rotate-45"} />
          </button>
          {services.length > 8 && (
            <Link to="/TharBnkOpportunities"><button className="text-xs text-blue-600 font-bold hover:underline">View All</button></Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-y-6 gap-x-2">
        {services.slice(0, 8).map((service) => (
          <ServiceIcon key={service._id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default React.memo(ServiceSection);