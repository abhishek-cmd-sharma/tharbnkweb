/* eslint-disable */
import React from 'react';
import { Link } from 'react-router-dom';
import config from '../config';

const ServiceIcon = ({ service }) => {

  // FIX: Use Regex to catch literal "\n" (escaped) AND actual newlines
  // /\\n/g  matches the literal characters \n
  // /\n/g   matches the invisible 'Enter' key character
  const formattedName = service.name 
    ? service.name.replace(/(\\n|\n)/g, ' ') 
    : '';

  const route = service.appRoute?.startsWith('/') ? service.appRoute : `/${service.appRoute || ''}`;

  let finalIconUrl = service.iconUrl || service.icon_url || service.icon;
  if (finalIconUrl && typeof finalIconUrl === 'string' && !finalIconUrl.startsWith('http') && !finalIconUrl.startsWith('/')) {
    finalIconUrl = `${config.API_URL}/${finalIconUrl}`;
  } else if (finalIconUrl && finalIconUrl.startsWith('/')) {
    // Local image (like Offline Money Transfer)
    finalIconUrl = finalIconUrl;
  }

  return (
    <Link 
      to={route}
      className="flex flex-col items-center gap-2 cursor-pointer group animate-in fade-in zoom-in duration-300"
    >
      <div className="relative w-28 h-28 sm:w-20 sm:h-20 bg-gray-50 rounded-2xl flex items-center justify-center mb-2 transition-all group-hover:bg-blue-50 group-hover:shadow-md border border-gray-100">
        
        {finalIconUrl ? (
          <img 
            src={finalIconUrl} 
            alt={formattedName} 
            className="w-20 h-20 sm:w-14 sm:h-14 object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform" 
            onError={(e) => { 
              e.target.onerror = null; 
              // Hide image on error to show the fallback div (we would need state for this, so let's just set it to a transparent pixel or hide it)
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }} 
          />
        ) : null}
        
        <div 
          style={{ display: finalIconUrl ? 'none' : 'flex' }}
          className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-bold items-center justify-center text-lg"
        >
          {formattedName.charAt(0)}
        </div>


      </div>

      {/* Display the clean name */}
      <span className="text-[11px] sm:text-xs font-semibold text-gray-700 text-center line-clamp-1 group-hover:text-blue-600">
        {formattedName}
      </span>
    </Link>
  );
};

export default React.memo(ServiceIcon);
