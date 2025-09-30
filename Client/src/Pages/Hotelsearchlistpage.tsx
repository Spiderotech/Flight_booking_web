import React, { useRef } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import HotelSearchOnListingPage from '../Components/Hotelsearchonlstingpage';
import HotelCard from '../Components/Hotelcard';
import MapArea from '../Components/Maparea'; // Assume this component handles the map
import { AiOutlineLeft, AiOutlineRight, AiOutlineDown, AiOutlineFilter } from 'react-icons/ai'; // Import react-icons

const Hotelsearchlistpage = () => {
  const filterRef = useRef(null);

  // Function to scroll left or right
  const scroll = (direction) => {
    const { current } = filterRef;
    if (direction === 'left') {
      current.scrollBy({ left: -200, behavior: 'smooth' });
    } else {
      current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  return (
    <>
      <Header />
      <HotelSearchOnListingPage />

      <div className="relative flex items-center justify-between px-10 py-4 bg-slate-100">
        {/* Fixed "All Filters" Button */}
        <button className="px-4 py-2 bg-white shadow rounded-full flex items-center gap-2 w-52  ">
          <AiOutlineFilter /> All Filters
        </button>

        {/* Left arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute left-72 z-10 bg-white shadow-md rounded-full p-2"
        >
          <AiOutlineLeft /> {/* Left arrow icon */}
        </button>

        {/* Filters container */}
        <div
          ref={filterRef}
          className="flex gap-2 overflow-x-auto whitespace-nowrap px-8 py-3 ml-40 scrollbar-hide"
          style={{ scrollBehavior: 'smooth' }}
        >
          <button className="px-4 py-2 bg-white shadow rounded-full flex items-center gap-2">
            Free breakfast
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full flex items-center gap-2">
            Price <AiOutlineDown />
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full flex items-center gap-2">
            Review Score <AiOutlineDown />
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full flex items-center gap-2">
            Amenities <AiOutlineDown />
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full">
            Hotel Class
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full">
            Freebies
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full">
            Type of Stay
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full">
            Location
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full">
            Neighborhoods
          </button>

          {/* New Filters */}
          <button className="px-4 py-2 bg-white shadow rounded-full flex items-center gap-2">
            Hotel chain <AiOutlineDown />
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full flex items-center gap-2">
            Style <AiOutlineDown />
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full flex items-center gap-2">
            Exclusive deals <AiOutlineDown />
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full flex items-center gap-2">
            Property name <AiOutlineDown />
          </button>
          <button className="px-4 py-2 bg-white shadow rounded-full flex items-center gap-2">
            Booking providers <AiOutlineDown />
          </button>
        </div>

        {/* Right arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute right-5 z-10 bg-white shadow-md rounded-full p-2"
        >
          <AiOutlineRight /> {/* Right arrow icon */}
        </button>
      </div>

      <div className="flex justify-between">
        {/* Left Side: Filters and Hotel Cards */}
        <div className="w-2/3 p-10 h-[calc(100vh-200px)] overflow-y-auto space-y-4">
          {/* Add a scrollable area for hotel cards */}
          <HotelCard />
          <HotelCard />
          <HotelCard />
          <HotelCard />
          <HotelCard />
          <HotelCard />
        </div>

        {/* Right Side: Map */}
        <div className="w-1/3 p-10">
          <MapArea />
        </div>
      </div>

      {/* Footer if needed */}
      <Footer />
    </>
  );
};

export default Hotelsearchlistpage;
