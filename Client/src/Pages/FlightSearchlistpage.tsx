import React, { useState } from 'react';
import FlightCard from '../Components/Flightsearchcard';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import FlightSearch from '../Components/SearchInflightlistpage';

// Dummy flight data
const dummyFlights = [
    { id: 1, airline: 'Airline 1', stops: 0, price: 8803, duration: 58, departure: '10:00 AM' },
    { id: 2, airline: 'Airline 2', stops: 1, price: 12000, duration: 120, departure: '1:00 PM' },
    { id: 3, airline: 'Airline 1', stops: 1, price: 7000, duration: 85, departure: '9:00 AM' },
    { id: 4, airline: 'Airline 2', stops: 0, price: 15000, duration: 150, departure: '11:00 AM' },
];

const Sidebar = ({ filters, setFilters }) => {
    const handleCheckboxChange = (filterType, value) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterType]: value,
        }));
    };

    const handleRangeChange = (filterType, value) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterType]: value,
        }));
    };

    return (
        <div className="w-1/4 p-4  m-4 bg-white mb-3 rounded-lg shadow-md ">
            <div className="mt-4">
                <h3 className="font-semibold">Stops</h3>
                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={filters.nonStop}
                            onChange={() => handleCheckboxChange('nonStop', !filters.nonStop)}
                        />
                        Non-stop
                    </label>
                </div>
                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={filters.oneStop}
                            onChange={() => handleCheckboxChange('oneStop', !filters.oneStop)}
                        />
                        One-stop
                    </label>
                </div>
            </div>

            {/* Price Range Filter */}
            <div className="mt-4">
                <h3 className="font-semibold">Price Range</h3>
                <input
                    type="range"
                    min="0"
                    max="20000"
                    value={filters.priceRange}
                    onChange={(e) => handleRangeChange('priceRange', e.target.value)}
                />
                <p>Up to ₹{filters.priceRange}</p>
            </div>

            {/* Journey Duration Filter */}
            <div className="mt-4">
                <h3 className="font-semibold">Journey Duration (mins)</h3>
                <input
                    type="range"
                    min="0"
                    max="300"
                    value={filters.duration}
                    onChange={(e) => handleRangeChange('duration', e.target.value)}
                />
                <p>Up to {filters.duration} minutes</p>
            </div>

            {/* Departure Time Filter */}
            <div className="mt-4">
                <h3 className="font-semibold">Departure Time</h3>
                <input
                    type="time"
                    value={filters.departure}
                    onChange={(e) => handleCheckboxChange('departure', e.target.value)}
                />
                <p>After {filters.departure}</p>
            </div>

            {/* Airline Filter */}
            <div className="mt-4">
                <h3 className="font-semibold">Airlines</h3>
                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={filters.airline1}
                            onChange={() => handleCheckboxChange('airline1', !filters.airline1)}
                        />
                        Airline 1
                    </label>
                </div>
                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={filters.airline2}
                            onChange={() => handleCheckboxChange('airline2', !filters.airline2)}
                        />
                        Airline 2
                    </label>
                </div>
            </div>
        </div>
    );
};


const FlightSearchlistpage = () => {
    const [filters, setFilters] = useState({
        nonStop: false,
        oneStop: false,
        priceRange: 20000,
        duration: 300,
        departure: '00:00',
        airline1: false,
        airline2: false,
    });

    const [sortBy, setSortBy] = useState('best');

    // Filter flights based on filters
    let filteredFlights = dummyFlights.filter(flight => {
        if (filters.nonStop && flight.stops !== 0) return false;
        if (filters.oneStop && flight.stops !== 1) return false;
        if (filters.priceRange && flight.price > filters.priceRange) return false;
        if (filters.duration && flight.duration > filters.duration) return false;
        if (filters.departure && flight.departure < filters.departure) return false;
        if (filters.airline1 && flight.airline !== 'Airline 1') return false;
        if (filters.airline2 && flight.airline !== 'Airline 2') return false;
        return true;
    });

    // Sort the flights based on selected sort option
    if (sortBy === 'cheapest') {
        filteredFlights = filteredFlights.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'fastest') {
        filteredFlights = filteredFlights.sort((a, b) => a.duration - b.duration);
    }

    return (
        <>
            <Header />
            <FlightSearch />

            {/* Sorting & Results Info */}


            <div className='flex'>
                <Sidebar filters={filters} setFilters={setFilters} />

                <div className='w-3/4 p-8'>
                    <div className="p-4 flex justify-between items-center bg-white mb-3 rounded-lg shadow-md">
                        <div>
                            <p>{filteredFlights.length} results</p>
                        </div>
                        <div className="flex space-x-20 items-center">
                            <div
                                className={`cursor-pointer p-2 border-r-2 ${sortBy === 'cheapest' ? 'text-blue-700 font-semibold border-blue-700' : 'text-gray-600'}`}
                                onClick={() => setSortBy('cheapest')}
                            >
                                <p>Cheapest</p>
                                <p>₹{Math.min(...filteredFlights.map((flight) => flight.price)) || ''} • {filteredFlights[0]?.duration || ''}</p>
                            </div>
                            <div
                                className={`cursor-pointer p-2 border-r-2 ${sortBy === 'best' ? 'text-blue-700 font-semibold border-blue-700' : 'text-gray-600'}`}
                                onClick={() => setSortBy('best')}
                            >
                                <p>Best</p>
                                <p>₹{filteredFlights[0]?.price || ''} • {filteredFlights[0]?.duration || ''}</p>
                            </div>
                            <div
                                className={`cursor-pointer p-2 ${sortBy === 'fastest' ? 'text-blue-700 font-semibold' : 'text-gray-600'}`}
                                onClick={() => setSortBy('fastest')}
                            >
                                <p>Quickest</p>
                                <p>₹{filteredFlights[0]?.price || ''} • {filteredFlights[0]?.fastestDuration || ''}</p>
                            </div>
                            <div className="ml-4">
                                <label>Sort by: </label>
                                <select
                                    className="p-2 border border-gray-300 rounded"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="best">Best</option>
                                    <option value="cheapest">Cheapest</option>
                                    <option value="fastest">Fastest</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {filteredFlights.length > 0 ? (
                        filteredFlights.map((flight) => (
                            <div key={flight.id} className="mb-4">
                                <FlightCard flight={flight} />
                            </div>
                        ))
                    ) : (
                        <p>No flights match your filters.</p>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default FlightSearchlistpage;
