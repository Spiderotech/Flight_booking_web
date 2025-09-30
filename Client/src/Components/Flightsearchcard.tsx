import React from 'react';
import { FiHeart, FiGlobe, FiUser, FiMenu, FiX } from 'react-icons/fi';

const FlightCard = () => {
  return (
    <div className="border rounded-lg shadow-md p-4 flex justify-between items-center bg-white mb-5">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        {/* Checkbox */}
      
        
        {/* Flight Details */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            {/* Airline logo */}
            <img src="air-india-logo-url" alt="Air India" className="h-6" />
            <div className="text-lg font-semibold">22:30 – 00:45</div>
            <span className="text-xs text-gray-500">+1</span>
          </div>
          <div className="text-sm text-gray-500">
            DEL Indira Gandhi – BOM Chhatrapati
          </div>
          <div className="flex items-center space-x-2 mt-2">
            {/* Second Flight details */}
            <img src="air-india-logo-url" alt="Air India" className="h-6" />
            <div className="text-lg font-semibold">07:40 – 11:10</div>
          </div>
          <div className="text-sm text-gray-500">
            BOM Chhatrapati – DEL Indira Gandhi
          </div>
          {/* Airline */}
          <div className="text-sm text-gray-500 mt-2">Air India</div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-col items-end">
        {/* Save/Share icons */}
        <div className="flex space-x-2 mb-2">
        <button className="p-2  text-gray-600 hover:bg-gray-100">
        <FiHeart className="h-6 w-6" aria-hidden="true" />
          </button>
         
        </div>

        {/* Price and Select Button */}
        <div className="text-xl font-semibold text-gray-800">₹ 11,795</div>
        <div className="text-sm text-gray-500">Economy</div>
        <button className="mt-2 px-4 py-2 bg-red-400 text-white rounded-lg hover:bg-red-600">
          Select
        </button>
      </div>
    </div>
  );
};

export default FlightCard;
