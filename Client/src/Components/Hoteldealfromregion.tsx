import React, { useState } from 'react';

const hotelsData = {
  Mumbai: [
    {
      name: 'The Taj Mahal Palace, Mumbai',
      distance: '14.39 km from city centre',
      rating: 4.5,
      reviews: 10548,
      price: 'Rp 3.816.790',
      image: 'https://media.istockphoto.com/id/1997169238/photo/humayuns-tomb-is-located-in-new-delhi-india.jpg?s=2048x2048&w=is&k=20&c=nTwImKpuP6KHhAdWpFFAAfZvcLkRcqnRlSXCGQxN0sc=', // Replace with actual image URL
      stars: 5,
    },
    {
      name: 'JW Marriott Mumbai Sahar',
      distance: '6.30 km from city centre',
      rating: 5,
      reviews: 5450,
      price: 'Rp 2.271.899',
      image: 'https://media.istockphoto.com/id/1997169238/photo/humayuns-tomb-is-located-in-new-delhi-india.jpg?s=2048x2048&w=is&k=20&c=nTwImKpuP6KHhAdWpFFAAfZvcLkRcqnRlSXCGQxN0sc=', // Replace with actual image URL
      stars: 5,
    },
    {
      name: 'Hotel Beacon T2',
      distance: '5.19 km from city centre',
      rating: 4.5,
      reviews: 754,
      price: 'Rp 636.132',
      image: 'https://media.istockphoto.com/id/1997169238/photo/humayuns-tomb-is-located-in-new-delhi-india.jpg?s=2048x2048&w=is&k=20&c=nTwImKpuP6KHhAdWpFFAAfZvcLkRcqnRlSXCGQxN0sc=', // Replace with actual image URL
      stars: 4,
    },
    
  ],
  'New Delhi': [
    {
        name: 'The Taj Mahal Palace, Mumbai',
        distance: '14.39 km from city centre',
        rating: 4.5,
        reviews: 10548,
        price: 'Rp 3.816.790',
        image: 'https://plus.unsplash.com/premium_photo-1661915320026-84ca2c96faa7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Replace with actual image URL
        stars: 5,
      },
      {
        name: 'JW Marriott Mumbai Sahar',
        distance: '6.30 km from city centre',
        rating: 5,
        reviews: 5450,
        price: 'Rp 2.271.899',
        image: 'https://media.istockphoto.com/id/1997169238/photo/humayuns-tomb-is-located-in-new-delhi-india.jpg?s=2048x2048&w=is&k=20&c=nTwImKpuP6KHhAdWpFFAAfZvcLkRcqnRlSXCGQxN0sc=', // Replace with actual image URL
        stars: 5,
      },
      {
        name: 'Hotel Beacon T2',
        distance: '5.19 km from city centre',
        rating: 4.5,
        reviews: 754,
        price: 'Rp 636.132',
        image: 'https://media.istockphoto.com/id/1997169238/photo/humayuns-tomb-is-located-in-new-delhi-india.jpg?s=2048x2048&w=is&k=20&c=nTwImKpuP6KHhAdWpFFAAfZvcLkRcqnRlSXCGQxN0sc=', // Replace with actual image URL
        stars: 4,
      },
     
  ],
  Bengaluru: [
    {
        name: 'The Taj Mahal Palace, Mumbai',
        distance: '14.39 km from city centre',
        rating: 4.5,
        reviews: 10548,
        price: 'Rp 3.816.790',
        image: 'https://plus.unsplash.com/premium_photo-1661915320026-84ca2c96faa7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Replace with actual image URL
        stars: 5,
      },
      {
        name: 'JW Marriott Mumbai Sahar',
        distance: '6.30 km from city centre',
        rating: 5,
        reviews: 5450,
        price: 'Rp 2.271.899',
        image: 'https://media.istockphoto.com/id/1997169238/photo/humayuns-tomb-is-located-in-new-delhi-india.jpg?s=2048x2048&w=is&k=20&c=nTwImKpuP6KHhAdWpFFAAfZvcLkRcqnRlSXCGQxN0sc=', // Replace with actual image URL
        stars: 5,
      },
      {
        name: 'Hotel Beacon T2',
        distance: '5.19 km from city centre',
        rating: 4.5,
        reviews: 754,
        price: 'Rp 636.132',
        image: 'https://media.istockphoto.com/id/1997169238/photo/humayuns-tomb-is-located-in-new-delhi-india.jpg?s=2048x2048&w=is&k=20&c=nTwImKpuP6KHhAdWpFFAAfZvcLkRcqnRlSXCGQxN0sc=', // Replace with actual image URL
        stars: 4,
      },
      
  ],
  Jaipur: [
    {
        name: 'The Taj Mahal Palace, Mumbai',
        distance: '14.39 km from city centre',
        rating: 4.5,
        reviews: 10548,
        price: 'Rp 3.816.790',
        image: 'https://media.istockphoto.com/id/1997169238/photo/humayuns-tomb-is-located-in-new-delhi-india.jpg?s=2048x2048&w=is&k=20&c=nTwImKpuP6KHhAdWpFFAAfZvcLkRcqnRlSXCGQxN0sc=', // Replace with actual image URL
        stars: 5,
      },
      {
        name: 'JW Marriott Mumbai Sahar',
        distance: '6.30 km from city centre',
        rating: 5,
        reviews: 5450,
        price: 'Rp 2.271.899',
        image: 'https://plus.unsplash.com/premium_photo-1661915320026-84ca2c96faa7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Replace with actual image URL
        stars: 5,
      },
      {
        name: 'Hotel Beacon T2',
        distance: '5.19 km from city centre',
        rating: 4.5,
        reviews: 754,
        price: 'Rp 636.132',
        image: 'https://media.istockphoto.com/id/1997169238/photo/humayuns-tomb-is-located-in-new-delhi-india.jpg?s=2048x2048&w=is&k=20&c=nTwImKpuP6KHhAdWpFFAAfZvcLkRcqnRlSXCGQxN0sc=', // Replace with actual image URL
        stars: 4,
      },
  ],
  Hyderabad: [
    {
        name: 'The Taj Mahal Palace, Mumbai',
        distance: '14.39 km from city centre',
        rating: 4.5,
        reviews: 10548,
        price: 'Rp 3.816.790',
        image: 'https://media.istockphoto.com/id/2164122991/photo/colorful-mountains-of-leh-ladakh.jpg?s=2048x2048&w=is&k=20&c=CziCrLqlomcYEOvtqMZRGh3ZyR8SRAePtyS8qVmKrrA=', // Replace with actual image URL
        stars: 5,
      },
      {
        name: 'JW Marriott Mumbai Sahar',
        distance: '6.30 km from city centre',
        rating: 5,
        reviews: 5450,
        price: 'Rp 2.271.899',
        image: 'https://media.istockphoto.com/id/2164122991/photo/colorful-mountains-of-leh-ladakh.jpg?s=2048x2048&w=is&k=20&c=CziCrLqlomcYEOvtqMZRGh3ZyR8SRAePtyS8qVmKrrA=', // Replace with actual image URL
        stars: 5,
      },
      {
        name: 'Hotel Beacon T2',
        distance: '5.19 km from city centre',
        rating: 4.5,
        reviews: 754,
        price: 'Rp 636.132',
        image: 'https://media.istockphoto.com/id/1997169238/photo/humayuns-tomb-is-located-in-new-delhi-india.jpg?s=2048x2048&w=is&k=20&c=nTwImKpuP6KHhAdWpFFAAfZvcLkRcqnRlSXCGQxN0sc=', // Replace with actual image URL
        stars: 4,
      },
  ],
};

const HotelCard = ({ hotel }) => {
  return (
    <div className="border rounded-lg shadow-md overflow-hidden w-full md:w-1/3 lg:w-1/4">
      <img
        src={hotel.image}
        alt={hotel.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg">{hotel.name}</h3>
        <p className="text-gray-600">{hotel.distance}</p>
        <div className="flex items-center mt-2">
          <span className="font-bold text-lg">{hotel.rating}</span>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnofA-2BsdKWDEa9bitpAW-x_2fJpqYAVNjg&s" // Replace with actual TripAdvisor logo URL
            alt="TripAdvisor"
            className="w-4 h-4 ml-2"
          />
          <span className="text-green-600 ml-2">{hotel.reviews} reviews</span>
        </div>
        <p className="text-gray-600 mt-2">{'⭐'.repeat(hotel.stars)}</p>
        <p className="font-bold text-xl mt-4">{hotel.price}</p>
        <p className="text-gray-600 text-sm">Per night</p>
      </div>
    </div>
  );
};

const HotelsList = () => {
  const [selectedCity, setSelectedCity] = useState('Mumbai');

  return (
    <div className="container mx-auto p-6 ">
      <h2 className="text-3xl font-bold mb-4">Hotels in your home country</h2>
      <p className="text-gray-600 mb-6">
        Your next adventure may be closer than you think. Discover hotels just
        beyond your doorstep.
      </p>

      {/* City Filter Buttons */}
      <div className="flex space-x-4 mb-6">
        {Object.keys(hotelsData).map((city) => (
          <button
            key={city}
            onClick={() => setSelectedCity(city)}
            className={`px-4 py-2 rounded-lg ${
              selectedCity === city
                ? 'bg-red-400 text-white'
                : 'bg-gray-200 text-gray-800'
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      {/* Hotel Cards */}
      <div className="flex flex-wrap gap-6">
        {hotelsData[selectedCity].map((hotel, index) => (
          <HotelCard hotel={hotel} key={index} />
        ))}
      </div>
    </div>
  );
};

export default HotelsList;
