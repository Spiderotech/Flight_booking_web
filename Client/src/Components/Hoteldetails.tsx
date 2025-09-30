import React from 'react';

const HotelDetail = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Section */}
      <Header />
      
      {/* Image Carousel Section */}
      <ImageCarousel />
      
      {/* Hotel Description Section */}
      <HotelDescription />
      
      {/* Booking Details Section */}
      <BookingDetails />
      
      {/* Location Map Section */}
      <LocationMap />
      
      {/* Amenities Section */}
      <Amenities />
    </div>
  );
};

// Header Component
const Header = () => {
  return (
    <div className="flex justify-between items-center border-b pb-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold">Baan Lucia (3 Bedroom Luxury Villa)</h1>
        <p className="text-gray-500 text-lg">Bo Phut</p>
      </div>
      <div className="flex items-center">
        <span className="text-2xl text-red-400 mr-4">₹60,292/night</span>
        <button className="bg-red-400 text-white px-4 py-2 rounded">View Deal</button>
      </div>
    </div>
  );
};

// Image Carousel Component
const ImageCarousel = () => {
    return (
      <div className="grid grid-rows-2 gap-4 mb-8">
        {/* Big Image */}
        <img 
          src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?cs=srgb&dl=pexels-thorsten-technoman-109353-338504.jpg&fm=jpg" 
          alt="Big Hotel Image" 
          className="row-span-1 w-full h-96 object-cover rounded-lg" 
        />
        
        {/* Small Images */}
        <div className="grid grid-cols-3 gap-4">
          <img 
            src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?cs=srgb&dl=pexels-thorsten-technoman-109353-338504.jpg&fm=jpg" 
            alt="Hotel Image 1" 
            className="w-full   object-cover rounded-lg" 
          />
          <img 
            src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?cs=srgb&dl=pexels-thorsten-technoman-109353-338504.jpg&fm=jpg" 
            alt="Hotel Image 2" 
            className="w-full  object-cover rounded-lg" 
          />
          <img 
            src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?cs=srgb&dl=pexels-thorsten-technoman-109353-338504.jpg&fm=jpg" 
            alt="Hotel Image 3" 
            className="w-full  object-cover rounded-lg" 
          />
        </div>
      </div>
    );
  };
  

// Hotel Description Component
const HotelDescription = () => {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-semibold mb-4">Overview</h2>
      <p className="text-gray-700">
        Bang Rak Beach, one of the few all-year swimmable beaches in Koh Samui is where you will find Baan Lucia...
        
      </p>
    </div>
  );
};

// Booking Details Component
const BookingDetails = () => {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-semibold mb-4">Available Rates</h2>
      <div className="bg-gray-100 p-4 rounded-lg">
        <p>Check-in: Wed 25/9</p>
        <p>Check-out: Sun 29/9</p>
        <p>1 room, 2 guests</p>
      </div>
    </div>
  );
};

// Location Map Component
const LocationMap = () => {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-semibold mb-4">Location - Bo Phut</h2>
      <iframe
        src="https://www.google.com/maps/embed?..."
        width="100%"
        height="450"
        allowFullScreen=""
        loading="lazy"
        title="Hotel Location"
        className="rounded-lg"
      ></iframe>
    </div>
  );
};

// Amenities Component
const Amenities = () => {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
      <ul className="list-disc list-inside">
        <li>Adults Only</li>
        <li>Pets not allowed</li>
        <li>No Smoking</li>
        {/* Add more amenities */}
      </ul>
    </div>
  );
};

export default HotelDetail;
