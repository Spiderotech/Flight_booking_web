import { FaPlaneDeparture, FaPlaneArrival } from 'react-icons/fa';

const FlightDeals = () => {
  const flightData = [
    {
      id: 1,
      location: 'Tezpur',
      country: 'India',
      image: 'https://media.istockphoto.com/id/1418328391/photo/the-beauty-of-taj-mahal.jpg?s=1024x1024&w=is&k=20&c=LxHi3Xvf3gzmJuYQb2sZbkxpdQUM102PHdjV9U7hcT8=', // Replace with actual image URLs
      flights: [
        { date: 'Wed, 25 Sep', route: 'IXI - TEZ', airline: 'Alliance Air' },
        { date: 'Fri, 27 Sep', route: 'TEZ - IXI', airline: 'Alliance Air' },
      ],
      price: 477,
      currency: '₹',
    },
    {
      id: 2,
      location: 'Dhaka',
      country: 'Bangladesh',
      image: 'https://media.istockphoto.com/id/1997169238/photo/humayuns-tomb-is-located-in-new-delhi-india.jpg?s=2048x2048&w=is&k=20&c=nTwImKpuP6KHhAdWpFFAAfZvcLkRcqnRlSXCGQxN0sc=',
      flights: [
        { date: 'Mon, 4 Nov', route: 'CCU - DAC', airline: 'US-Bangla Airlines' },
        { date: 'Thu, 7 Nov', route: 'DAC - CCU', airline: 'US-Bangla Airlines' },
      ],
      price: 8912,
      currency: '₹',
    },
    {
        id: 2,
        location: 'Dhaka',
        country: 'Bangladesh',
        image: 'https://plus.unsplash.com/premium_photo-1661915320026-84ca2c96faa7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        flights: [
          { date: 'Mon, 4 Nov', route: 'CCU - DAC', airline: 'US-Bangla Airlines' },
          { date: 'Thu, 7 Nov', route: 'DAC - CCU', airline: 'US-Bangla Airlines' },
        ],
        price: 8912,
        currency: '₹',
      },
      {
        id: 2,
        location: 'Dhaka',
        country: 'Bangladesh',
        image: 'https://media.istockphoto.com/id/2164122991/photo/colorful-mountains-of-leh-ladakh.jpg?s=2048x2048&w=is&k=20&c=CziCrLqlomcYEOvtqMZRGh3ZyR8SRAePtyS8qVmKrrA=',
        flights: [
          { date: 'Mon, 4 Nov', route: 'CCU - DAC', airline: 'US-Bangla Airlines' },
          { date: 'Thu, 7 Nov', route: 'DAC - CCU', airline: 'US-Bangla Airlines' },
        ],
        price: 8912,
        currency: '₹',
      },
    // Add more flight data objects
  ];

  return (
    <div className="p-20">
      <h1 className="text-2xl font-bold mb-6">Flight deals from India</h1>
      <p className="text-gray-500 mb-6">
        Here are the flight deals with the lowest prices. Act fast—they all depart within the next three months.
      </p>
      <div className="space-y-6"> {/* Changed to have spacing between cards */}
        {flightData.map((flight) => (
          <div key={flight.id} className="border rounded-lg shadow-md overflow-hidden flex">
            <img src={flight.image} alt={flight.location} className="w-1/3 h-auto object-cover" /> {/* Image takes 1/3 of width */}
            <div className="p-4 w-2/3"> {/* Text takes 2/3 of width */}
              <h2 className="text-xl font-semibold">{flight.location}, {flight.country}</h2>
              <div className="mt-4 space-y-2">
                {flight.flights.map((f, index) => (
                  <div key={index} className="flex items-center">
                    <FaPlaneDeparture className="mr-2 text-lg text-gray-500" />
                    <span>{f.date}</span>
                    <span className="ml-4">{f.route} with {f.airline}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-blue-600 text-lg font-semibold">
                from {flight.currency} {flight.price}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlightDeals;
