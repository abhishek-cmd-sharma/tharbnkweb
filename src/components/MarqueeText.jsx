/* eslint-disable */
import React from 'react';

const MarqueeText = ({ text }) => {
  return (
    <div className="bg-blue-50 border border-blue-100 rounded-xl mb-6 overflow-hidden">
      <marquee 
        scrollamount="8" 
        className="py-3 px-4 text-blue-900 font-medium text-sm flex items-center"
      >
        {text}
      </marquee>
    </div>
  );
};

export default MarqueeText;

