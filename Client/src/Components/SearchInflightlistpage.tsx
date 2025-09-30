import React, { useState, useEffect, ChangeEvent } from 'react';
import { useAirportsAutocomplete, Suggestion } from '@kevinhle/use-airports-autocomplete';

const FlightSearch = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [depart, setDepart] = useState('2024-09-25');
    const [returnDate, setReturnDate] = useState('2024-10-02');
    const [travellers, setTravellers] = useState('3 Travellers, Economy');
    const [nearbyAirportsFrom, setNearbyAirportsFrom] = useState(false);
    const [nearbyAirportsTo, setNearbyAirportsTo] = useState(false);
    const [directFlights, setDirectFlights] = useState(false);
    const [isTravellersDropdownOpen, setIsTravellersDropdownOpen] = useState(false);
    const [adults, setAdults] = useState(2);
    const [children, setChildren] = useState(1);
    const [childAges, setChildAges] = useState([3]);
    const [tripType, setTripType] = useState('Return'); 

    const {
        ready: fromReady,
        init: fromInit,
        value: fromValue,
        setValue: setFromValue,
        suggestions: { data: fromData },
    } = useAirportsAutocomplete();

    const {
        ready: toReady,
        init: toInit,
        value: toValue,
        setValue: setToValue,
        suggestions: { data: toData },
    } = useAirportsAutocomplete();

    useEffect(() => {
        fromInit();
        toInit();
    }, [fromInit, toInit]);

    const handleFromInput = (e: ChangeEvent<HTMLInputElement>): void => {
        setFromValue(e.target.value);
    };

    const handleToInput = (e: ChangeEvent<HTMLInputElement>): void => {
        setToValue(e.target.value);
    };

    const handleFromSelect = (val: string): void => {
        setFromValue(val, false);
    };

    const handleToSelect = (val: string): void => {
        setToValue(val, false);
    };

    const handleSearch = () => {
        console.log({
            from: fromValue,
            to: toValue,
            depart,
            returnDate,
            travellers,
            nearbyAirportsFrom,
            nearbyAirportsTo,
            directFlights,
            adults,
            children,
            childAges,
        });
    };

    const updateTravellers = () => {
        setTravellers(`${adults + children} Travellers, Economy`);
        setIsTravellersDropdownOpen(false);
    };

    const handleChildrenChange = (newChildrenCount: number) => {
        setChildren(newChildrenCount);
        if (newChildrenCount > childAges.length) {
            setChildAges([...childAges, ...Array(newChildrenCount - childAges.length).fill(0)]);
        } else {
            setChildAges(childAges.slice(0, newChildrenCount));
        }
    };

    const handleChildAgeChange = (index: number, age: number) => {
        const updatedAges = [...childAges];
        updatedAges[index] = age;
        setChildAges(updatedAges);
    };

    const renderFromSuggestions = (): JSX.Element | null => {
        if (!fromData.length) return null;
        return (
            <ul className="absolute z-10 bg-white border border-gray-300 w-[95%] max-h-40 overflow-y-auto mt-12">
                {fromData.map(({ name, IATA }: Suggestion) => (
                    <li
                        key={IATA}
                        className="p-2 cursor-pointer hover:bg-gray-200"
                        onClick={() => handleFromSelect(`${IATA} ${name}`)}
                    >
                        {IATA} - {name}
                    </li>
                ))}
            </ul>
        );
    };

    const renderToSuggestions = (): JSX.Element | null => {
        if (!toData.length) return null;
        return (
            <ul className="absolute z-10 bg-white border border-gray-300 w-[95%] max-h-40 overflow-y-auto mt-12">
                {toData.map(({ name, IATA }: Suggestion) => (
                    <li
                        key={IATA}
                        className="p-2 cursor-pointer hover:bg-gray-200"
                        onClick={() => handleToSelect(`${IATA} ${name}`)}
                    >
                        {IATA} - {name}
                    </li>
                ))}
            </ul>
        );
    };

    const handleSearchClick = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <div className="w-full flex justify-center items-center flex-col">
            {/* This first div is always visible */}
            <div
                className={`w-full px-20 py-10 bg-red-400  text-white flex items-center justify-between cursor-pointer ${isExpanded ? '' : ''}`}
                onClick={handleSearchClick}
            >
                {/* Search Icon */}
                <div className="flex items-center gap-2 bg-[#0084FF] p-2 rounded-full">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                        className="w-5 h-5"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                </div>

                {/* Route Info */}
                <div className="flex-1 mx-2">
                    <span className="text-white">Kochi (COK) - Kannur (CNN) • 1 adult, Economy</span>
                </div>

                {/* Date Navigation */}
                <div className="flex items-center gap-2 text-white">
                    {/* Depart Date */}
                    <div className="flex items-center gap-2">
                        <button className="p-1 rounded bg-white">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                                className="w-4 h-4 text-black"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </button>
                        <span className="text-sm">Sat, 28 Sep</span>
                        <button className="p-1 rounded bg-white">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                                className="w-4 h-4 text-black"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    </div>

                    <span className="mx-2">•</span>

                    {/* Return Date */}
                    <div className="flex items-center gap-2">
                        <button className="p-1 rounded  bg-white">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                                className="w-4 h-4 text-black"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </button>
                        <span className="text-sm">Sat, 5 Oct</span>
                        <button className="p-1 rounded  bg-white">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                                 className="w-4 h-4 text-black"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>


            {isExpanded && (
                <div className="relative bg-red-400 text-white p-6 w-full sm:px-6">
                    <div className="flex  space-x-4 mb-4">
                    <label className="flex items-center">
                        <input
                            type="radio"
                            name="tripType"
                            value="Return"
                            checked={tripType === 'Return'}
                            onChange={(e) => setTripType(e.target.value)}
                            className="form-radio"
                        />
                        <span className="ml-2">Return</span>
                    </label>
                    <label className="flex items-center">
                        <input
                            type="radio"
                            name="tripType"
                            value="One-way"
                            checked={tripType === 'One-way'}
                            onChange={(e) => setTripType(e.target.value)}
                            className="form-radio"
                        />
                        <span className="ml-2">One-way</span>
                    </label>
                    <label className="flex items-center">
                        <input
                            type="radio"
                            name="tripType"
                            value="Multi-city"
                            checked={tripType === 'Multi-city'}
                            onChange={(e) => setTripType(e.target.value)}
                            className="form-radio"
                        />
                        <span className="ml-2">Multi-city</span>
                    </label>
                </div>
                    <div className="flex flex-wrap lg:flex-nowrap items-center lg:space-x-4 space-y-4 lg:space-y-0">
                        
                        <div className="relative flex flex-col p-2 bg-white text-black rounded-lg w-full lg:w-1/5">
                            <label className="text-gray-500 text-sm">From</label>
                            <input
                                className="w-full"
                                value={fromValue}
                                onChange={handleFromInput}
                                disabled={!fromReady}
                                placeholder="Enter departure airport"
                            />
                            {renderFromSuggestions()}
                        </div>

                        <div className="relative flex flex-col p-2 bg-white text-black rounded-lg w-full lg:w-1/5">
                            <label className="text-gray-500 text-sm">To</label>
                            <input
                                className="w-full"
                                value={toValue}
                                onChange={handleToInput}
                                disabled={!toReady}
                                placeholder="Enter destination airport"
                            />
                            {renderToSuggestions()}
                        </div>

                        <div className="flex flex-col p-2 bg-white text-black rounded-lg w-full lg:w-1/5">
                            <label className="text-gray-500 text-sm">Depart</label>
                            <input
                                type="date"
                                value={depart}
                                onChange={(e) => setDepart(e.target.value)}
                                className="border-none focus:outline-none"
                            />
                        </div>

                        <div className="flex flex-col p-2 bg-white text-black rounded-lg w-full lg:w-1/5">
                            <label className="text-gray-500 text-sm">Return</label>
                            <input
                                type="date"
                                value={returnDate}
                                onChange={(e) => setReturnDate(e.target.value)}
                                className="border-none focus:outline-none"
                            />
                        </div>

                        <div className="relative flex flex-col p-2 bg-white text-black rounded-lg w-full lg:w-1/5">
                            <label className="text-gray-500 text-sm">Travellers and cabin class</label>
                            <div
                                className="border-none focus:outline-none cursor-pointer"
                                onClick={() => setIsTravellersDropdownOpen(!isTravellersDropdownOpen)}
                            >
                                {travellers}
                            </div>

                            {isTravellersDropdownOpen && (
                                <div className="absolute z-20 mt-14 bg-white p-4 shadow-md rounded-lg w-[95%]">
                                    <h4 className="text-sm mb-2">Adults</h4>
                                    <div className="flex items-center justify-between mb-4">
                                        <button
                                            className="p-2 bg-gray-200 rounded"
                                            onClick={() => setAdults(adults > 1 ? adults - 1 : 1)}
                                        >
                                            -
                                        </button>
                                        <span>{adults}</span>
                                        <button
                                            className="p-2 bg-gray-200 rounded"
                                            onClick={() => setAdults(adults + 1)}
                                        >
                                            +
                                        </button>
                                    </div>

                                    <h4 className="text-sm mb-2">Children</h4>
                                    <div className="flex items-center justify-between mb-4">
                                        <button
                                            className="p-2 bg-gray-200 rounded"
                                            onClick={() => handleChildrenChange(children > 0 ? children - 1 : 0)}
                                        >
                                            -
                                        </button>
                                        <span>{children}</span>
                                        <button
                                            className="p-2 bg-gray-200 rounded"
                                            onClick={() => handleChildrenChange(children + 1)}
                                        >
                                            +
                                        </button>
                                    </div>

                                    {children > 0 && (
                                        <>
                                            {childAges.map((age, index) => (
                                                <div key={index} className="mb-4">
                                                    <h4 className="text-sm mb-2">{`Age of child ${index + 1}`}</h4>
                                                    <select
                                                        className="w-full p-2 bg-gray-200 rounded-lg"
                                                        value={age}
                                                        onChange={(e) =>
                                                            handleChildAgeChange(index, parseInt(e.target.value))
                                                        }
                                                    >
                                                        {[...Array(18).keys()].map((ageOption) => (
                                                            <option key={ageOption} value={ageOption}>
                                                                {ageOption}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            ))}
                                        </>
                                    )}

                                    <button
                                        onClick={updateTravellers}
                                        className="mt-4 p-2 bg-blue-500 text-white rounded-lg w-full"
                                    >
                                        Apply
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-wrap lg:flex-nowrap space-y-2 lg:space-y-0 lg:space-x-4 mt-4">
                        <label className="flex items-center space-x-2 w-full lg:w-auto">
                            <input
                                type="checkbox"
                                checked={nearbyAirportsFrom}
                                onChange={() => setNearbyAirportsFrom(!nearbyAirportsFrom)}
                                className="form-checkbox"
                            />
                            <span>Add nearby airports</span>
                        </label>
                        <label className="flex items-center space-x-2 w-full lg:w-auto">
                            <input
                                type="checkbox"
                                checked={nearbyAirportsTo}
                                onChange={() => setNearbyAirportsTo(!nearbyAirportsTo)}
                                className="form-checkbox"
                            />
                            <span>Add nearby airports</span>
                        </label>
                        <label className="flex items-center space-x-2 w-full lg:w-auto">
                            <input
                                type="checkbox"
                                checked={directFlights}
                                onChange={() => setDirectFlights(!directFlights)}
                                className="form-checkbox"
                            />
                            <span>Direct flights</span>
                        </label>

                        <div className="flex justify-center lg:justify-start w-full lg:w-auto mt-4 lg:mt-0">
                            <button
                                onClick={handleSearch}
                                className="bg-red-300 text-white py-3 px-8 rounded-lg hover:bg-red-600 w-full lg:w-auto"
                            >
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FlightSearch;
