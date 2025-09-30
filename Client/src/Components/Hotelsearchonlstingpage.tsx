import React, { useState } from 'react';

const HotelSearchOnListingPage = () => {
    const [showDropdown, setShowDropdown] = useState(false);
    const [adults, setAdults] = useState(2);
    const [children, setChildren] = useState(0);
    const [rooms, setRooms] = useState(1);
    const [childrenAges, setChildrenAges] = useState([]);

    // Function to add/remove child age input
    const handleChildrenChange = (newChildrenCount) => {
        setChildren(newChildrenCount);
        if (newChildrenCount > children) {
            setChildrenAges([...childrenAges, 1]); // Add default age 1
        } else {
            setChildrenAges(childrenAges.slice(0, newChildrenCount)); // Remove age inputs if children decrease
        }
    };

    return (
        <div className="relative bg-red-400 p-6">
            <form className="space-y-4 px-20">
                <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-4 space-y-4 lg:space-y-0">
                    <input
                        type="text"
                        placeholder="Enter destination or hotel name"
                        className="w-full p-3 border rounded-lg lg:w-1/3"
                    />
                    <div className="flex space-x-4 w-full lg:w-1/3">
                        <input
                            type="date"
                            placeholder="Check-in"
                            className="w-1/2 p-3 border rounded-lg"
                        />
                        <input
                            type="date"
                            placeholder="Check-out"
                            className="w-1/2 p-3 border rounded-lg"
                        />
                    </div>

                    <div className="relative lg:w-1/3">
                        <div
                            className="p-3 border rounded-lg w-full cursor-pointer bg-white"
                            onClick={() => setShowDropdown(!showDropdown)}
                        >
                            {`${adults} adults, ${children} children, ${rooms} room(s)`}
                        </div>
                        {showDropdown && (
                            <div className="absolute top-full mt-2 bg-white p-4 rounded-lg shadow-lg z-10 w-full">
                                <div className="flex items-center justify-between mb-4">
                                    <span>Adults</span>
                                    <div className="flex items-center space-x-2">
                                        <button
                                            type="button"
                                            className="border p-1 rounded"
                                            onClick={() => setAdults(Math.max(1, adults - 1))}
                                        >
                                            -
                                        </button>
                                        <span>{adults}</span>
                                        <button
                                            type="button"
                                            className="border p-1 rounded"
                                            onClick={() => setAdults(adults + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between mb-4">
                                    <span>Children</span>
                                    <div className="flex items-center space-x-2">
                                        <button
                                            type="button"
                                            className="border p-1 rounded"
                                            onClick={() => handleChildrenChange(Math.max(0, children - 1))}
                                        >
                                            -
                                        </button>
                                        <span>{children}</span>
                                        <button
                                            type="button"
                                            className="border p-1 rounded"
                                            onClick={() => handleChildrenChange(children + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                                {children > 0 && (
                                    <div className="mb-4">
                                        <span>Ages of children?</span>
                                        <div className="flex flex-wrap  mt-2 ">
                                            {childrenAges.map((age, index) => (
                                                <select
                                                    key={index}
                                                    className=" border rounded-lg  "
                                                    value={age}
                                                    onChange={(e) => {
                                                        const updatedAges = [...childrenAges];
                                                        updatedAges[index] = e.target.value;
                                                        setChildrenAges(updatedAges);
                                                    }}
                                                >
                                                    {[...Array(18)].map((_, i) => (
                                                        <option key={i} value={i + 1}>{i + 1} years old</option>
                                                    ))}
                                                </select>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                 <div className="flex items-center justify-between mb-4">
                  <span>Rooms</span>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      className="border p-1 rounded"
                      onClick={() => setRooms(Math.max(1, rooms - 1))}
                    >
                      -
                    </button>
                    <span>{rooms}</span>
                    <button
                      type="button"
                      className="border p-1 rounded"
                      onClick={() => setRooms(rooms + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <button
                    type="button"
                    className="text-blue-500"
                    onClick={() => setShowDropdown(false)}
                  >
                    Done
                  </button>
                </div>

                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="bg-red-300 text-white px-4 py-3  rounded-lg hover:bg-red-600 transition"
                    >
                        Search
                    </button>
                </div>
            </form>
        </div>
    );
};

export default HotelSearchOnListingPage;
