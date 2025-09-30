import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { AiOutlineRight } from 'react-icons/ai';
import { logout } from '../redux/reducer/userSlice'; // Make sure to replace with your actual logout action

type RootState = {
    user: {
      value: {
        id: string | null;
        name: string | null;
        email: string | null;
        access_token: string | null;
      };
    };
  };

const Profilepage = () => {
    const [activeSection, setActiveSection] = useState('bookings');
    const [activeTab, setActiveTab] = useState('hotels');

    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    // Access user data from Redux
    const user = useSelector((state: RootState) => state.user.value);

    // Handle logout functionality
    const handleLogout = () => {
        dispatch(logout()); // Dispatch the logout action
        navigate('/'); // Redirect to the homepage after logout
    };

    return (
        <>
            <Header />
            <div className="w-full p-20 bg-white shadow-lg rounded-lg flex flex-col md:flex-row">

                {/* Sidebar */}
                <div className="w-full md:w-1/3 p-6 border-r border-gray-200">
                    <div className="flex flex-col items-center text-center">
                        <div className="bg-orange-600 w-20 h-20 flex items-center justify-center rounded-full text-white text-4xl">
                            {user?.name?.charAt(0).toUpperCase() || 'I'}
                        </div>
                        <h2 className="mt-4 font-bold text-xl">Hi there, {user?.name || 'Guest'}!</h2>
                        <p className="text-gray-600">{user?.email || 'useremail'}</p>
                    </div>

                    <div className="mt-8">
                        <ul className="space-y-4">
                            <li className="flex items-center space-x-3">
                                <button
                                    onClick={() => setActiveSection('bookings')}
                                    className={`text-lg font-medium ${activeSection === 'bookings' ? 'text-red-600' : ''}`}
                                >
                                    Your Bookings
                                </button>
                            </li>
                            <li className="flex items-center space-x-3">
                                <button
                                    onClick={() => setActiveSection('history')}
                                    className={`text-lg font-medium ${activeSection === 'history' ? 'text-red-600' : ''}`}
                                >
                                    History
                                </button>
                            </li>
                            <li className="flex items-center space-x-3">
                                <button
                                    onClick={() => setActiveSection('account')}
                                    className={`text-lg font-medium ${activeSection === 'account' ? 'text-red-600' : ''}`}
                                >
                                    Account
                                </button>
                            </li>
                            <li className="flex items-center space-x-3">
                                <button
                                    onClick={() => setActiveSection('saved')}
                                    className={`text-lg font-medium ${activeSection === 'saved' ? 'text-red-600' : ''}`}
                                >
                                    Saved
                                </button>
                            </li>
                        </ul>
                    </div>

                    <button
                        className="mt-10 py-2 px-4 bg-gray-300 rounded-lg w-full font-medium"
                        onClick={handleLogout}
                    >
                        Log out
                    </button>
                </div>

                {/* Main Content */}
                <div className="w-full md:w-2/3 p-6">
                    {/* Conditionally render based on activeSection */}
                    {activeSection === 'bookings' && (
                        <div>
                            <h2 className="font-semibold text-2xl">Your Bookings</h2>
                            {/* Tab Navigation for Hotels/Flights */}
                            <div className="flex space-x-8 mt-6">
                                <button
                                    className={`pb-2 ${activeTab === 'hotels' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
                                    onClick={() => setActiveTab('hotels')}
                                >
                                    Hotels
                                </button>
                                <button
                                    className={`pb-2 ${activeTab === 'flights' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
                                    onClick={() => setActiveTab('flights')}
                                >
                                    Flights
                                </button>
                            </div>

                            {/* Tab Content */}
                            {activeTab === 'hotels' && (
                                <div className="mt-6 text-center">
                                    <img src="your-hotel-image-placeholder" alt="No bookings" className="mx-auto" />
                                    <p className="font-semibold mt-4">No bookings found</p>
                                    <p className="text-gray-500 mt-2">
                                        Please check your inbox for a confirmation email from us or your booking provider.
                                    </p>
                                    <a href="#" className="text-blue-600 mt-2 block">Find out more</a>
                                </div>
                            )}

                            {activeTab === 'flights' && (
                                <div className="mt-6 text-center">
                                    <img src="your-flight-image-placeholder" alt="No bookings" className="mx-auto" />
                                    <p className="font-semibold mt-4">Sorry, we can't show flights here yet</p>
                                    <p className="text-gray-500 mt-2">
                                        To get your booking info, please check your confirmation email or contact the provider.
                                    </p>
                                    <a href="#" className="text-blue-600 mt-2 block">Get help</a>
                                </div>
                            )}
                        </div>
                    )}

                    {activeSection === 'account' && (
                        <div className="pt-8">
                            <h2 className="font-semibold text-2xl">Account</h2>

                            {/* General Info Section */}
                            <div className="mt-6">
                                <h3 className="font-semibold text-lg">General info</h3>
                                <div className="mt-2">
                                    <p className="text-sm font-medium">Email</p>
                                    <p className="text-lg">{user?.email || 'useremail'}</p>
                                </div>
                            </div>

                            {/* Subscriptions Section */}
                            <div className="mt-6">
                                <h3 className="font-semibold text-lg">Subscriptions</h3>
                                <div className="mt-2">
                                    <label className="flex items-center space-x-2">
                                        <input type="checkbox" />
                                        <span className="text-sm">I'd like to get the latest travel deals, news and inspiration sent straight to my inbox.</span>
                                    </label>
                                </div>
                            </div>

                            {/* Preferred Departure Airports Section */}

                            {/* Account Section */}
                            <div className="mt-6">
                                <h3 className="font-semibold text-lg">Account</h3>
                                <div className="mt-4 flex justify-between items-center">
                                    <p className="text-lg font-medium">Delete account</p>
                                    <button className="bg-white shadow-md rounded-full p-2">
                                        <AiOutlineRight />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                    {activeSection === 'saved' && (
                        <div>
                            <h2 className="font-semibold text-2xl">Saved</h2>
                            {/* Tab Navigation for Hotels/Flights */}
                            <div className="flex space-x-8 mt-6">
                                <button
                                    className={`pb-2 ${activeTab === 'hotels' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
                                    onClick={() => setActiveTab('hotels')}
                                >
                                    Hotels
                                </button>
                                <button
                                    className={`pb-2 ${activeTab === 'flights' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
                                    onClick={() => setActiveTab('flights')}
                                >
                                    Flights
                                </button>
                            </div>

                            {/* Tab Content */}
                            {activeTab === 'hotels' && (
                                <div className="mt-6 text-center">
                                    <img src="your-hotel-image-placeholder" alt="No bookings" className="mx-auto" />
                                    <p className="font-semibold mt-4">No bookings found</p>
                                    <p className="text-gray-500 mt-2">
                                        Please check your inbox for a confirmation email from us or your booking provider.
                                    </p>
                                    <a href="#" className="text-blue-600 mt-2 block">Find out more</a>
                                </div>
                            )}

                            {activeTab === 'flights' && (
                                <div className="mt-6 text-center">
                                    <img src="your-flight-image-placeholder" alt="No bookings" className="mx-auto" />
                                    <p className="font-semibold mt-4">Sorry, we can't show flights here yet</p>
                                    <p className="text-gray-500 mt-2">
                                        To get your booking info, please check your confirmation email or contact the provider.
                                    </p>
                                    <a href="#" className="text-blue-600 mt-2 block">Get help</a>
                                </div>
                            )}
                        </div>
                    )}
                    {activeSection === 'history' && (
                        <div>
                            <h2 className="font-semibold text-2xl">History</h2>
                            {/* Tab Navigation for Hotels/Flights */}
                            <div className="flex space-x-8 mt-6">
                                <button
                                    className={`pb-2 ${activeTab === 'hotels' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
                                    onClick={() => setActiveTab('hotels')}
                                >
                                    Hotels
                                </button>
                                <button
                                    className={`pb-2 ${activeTab === 'flights' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
                                    onClick={() => setActiveTab('flights')}
                                >
                                    Flights
                                </button>
                            </div>

                            {/* Tab Content */}
                            {activeTab === 'hotels' && (
                                <div className="mt-6 text-center">
                                    <img src="your-hotel-image-placeholder" alt="No bookings" className="mx-auto" />
                                    <p className="font-semibold mt-4">No bookings found</p>
                                    <p className="text-gray-500 mt-2">
                                        Please check your inbox for a confirmation email from us or your booking provider.
                                    </p>
                                    <a href="#" className="text-blue-600 mt-2 block">Find out more</a>
                                </div>
                            )}

                            {activeTab === 'flights' && (
                                <div className="mt-6 text-center">
                                    <img src="your-flight-image-placeholder" alt="No bookings" className="mx-auto" />
                                    <p className="font-semibold mt-4">Sorry, we can't show flights here yet</p>
                                    <p className="text-gray-500 mt-2">
                                        To get your booking info, please check your confirmation email or contact the provider.
                                    </p>
                                    <a href="#" className="text-blue-600 mt-2 block">Get help</a>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Profilepage;
