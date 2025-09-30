import React from 'react';
import { useNavigate } from 'react-router-dom';

const HotelCard = () => {
    const navigate = useNavigate();

  const handleCardClick = () => {
    // Navigate to the desired route, e.g., /hotel-details
    navigate('/hoteldetails');
  };
  return (
    <div className="flex border rounded-lg shadow-lg overflow-hidden" onClick={handleCardClick}>
      {/* Left section with images */}
      <div className="w-1/3">
        <img
          className="w-full h-full object-cover"
          src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?cs=srgb&dl=pexels-thorsten-technoman-109353-338504.jpg&fm=jpg"
          alt="Hotel"
        />
        <div className="flex space-x-1 mt-1">
          <img
            className="w-1/4 h-12 object-cover"
            src="https://your-image-url.com"
            alt="Thumbnail 1"
          />
          <img
            className="w-1/4 h-12 object-cover"
            src="https://your-image-url.com"
            alt="Thumbnail 2"
          />
          <img
            className="w-1/4 h-12 object-cover"
            src="https://your-image-url.com"
            alt="Thumbnail 3"
          />
          <div className="w-1/4 h-12 flex items-center justify-center bg-gray-100">
            +165
          </div>
        </div>
      </div>

      {/* Right section with details */}
      <div className="w-2/3 flex flex-col p-4">
        {/* Hotel name and rating */}
        <div className="flex justify-between">
          <div>
            <h2 className="text-xl font-bold">The Park Hyderabad, Banjara Hills</h2>
            <p className="text-gray-500">Near Hussain Sagar Lake</p>
            <p className="text-sm text-gray-500">1.54 km from Lokesh Tailors</p>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-lg text-gray-900 font-bold">Rp 1,041,979</span>
            <span className="text-sm text-gray-400">a night</span>
            <a href="https://agoda.com" className="text-blue-600 hover:underline">
              agoda
            </a>
          </div>
        </div>

        {/* Reviews and Location Rating */}
        <div className="flex items-center mt-2 space-x-2">
          <div className="flex items-center">
            <span className="text-yellow-500">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            <span className="ml-1 text-gray-700">4.5</span>
            <span className="ml-1 text-gray-500">(4,022 reviews)</span>
          </div>
          <div className="ml-4 text-sm text-gray-500">Location 4.5 / 5</div>
        </div>

        {/* Booking Options */}
        <div className="flex justify-between mt-4">
          <div className="flex space-x-4">
            <div>
              <a href="https://trip.com" className="text-blue-600 hover:underline">
                Trip.com
              </a>
              <p className="text-gray-700">Rp 1,328,543</p>
            </div>
            <div>
              <a href="https://makemytrip.com" className="text-blue-600 hover:underline">
                MakeMyTrip
              </a>
              <p className="text-gray-700">Rp 1,203,379</p>
            </div>
            <div>
              <a href="#" className="text-blue-600 hover:underline">
                See more
              </a>
            </div>
          </div>

          <a
            href="https://agoda.com"
            className=" px-4 py-3 bg-red-400 text-white text-center rounded-lg hover:bg-blue-700"
          >
            Go to site
          </a>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
