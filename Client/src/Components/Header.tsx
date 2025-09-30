import React, { useState, useEffect } from 'react';
import {
    Disclosure,
} from '@headlessui/react';
import { FiHeart, FiUser, FiMenu, FiX, FiGlobe } from 'react-icons/fi';
import { IoAirplaneOutline } from 'react-icons/io5';
import { FaHotel } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoginModal from '../Components/Modals/LoginModal';
import LanguageRegionModal from '../Components/Modals/LanguageRegionModal';

const navigation = [
    { name: 'Flights', href: '/flights', current: true, icon: IoAirplaneOutline },
    { name: 'Hotels', href: '/hotels', current: true, icon: FaHotel },
];

const Header = () => {
    function classNames(...classes: any[]) {
        return classes.filter(Boolean).join(' ');
    }

    const navigate = useNavigate();
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [isRegionModalOpen, setIsRegionModalOpen] = useState(false);
    const [selectedSettings, setSelectedSettings] = useState({
        language: null,
        country: null,
        currency: null
    });

    const handleLoginClick = () => {
        setIsLoginModalOpen(true);
    };

    const handleRegionClick = () => {
        setIsRegionModalOpen(true);
    };

    const handleLoginModalClose = () => {
        setIsLoginModalOpen(false);
    };

    const handleRegionModalClose = () => {
        setIsRegionModalOpen(false);
    };

    // Access the user data from the Redux store
    const userdata = useSelector((state: RootState) => state.user.value);

    // Determine if the user is authenticated
    const isAuthenticated = Boolean(userdata?.access_token);

    // Navigate to the account page
    const handleAccountClick = () => {
        navigate('/account'); // Replace '/account' with your actual account page route
    };

    // Load selected region settings from localStorage
    const loadSettingsFromLocalStorage = () => {
        const storedLanguage = JSON.parse(localStorage.getItem('selectedLanguage'));
        const storedCountry = JSON.parse(localStorage.getItem('selectedCountry'));
        const storedCurrency = JSON.parse(localStorage.getItem('selectedCurrency'));
        setSelectedSettings({
            language: storedLanguage,
            country: storedCountry,
            currency: storedCurrency
        });
    };

    // Save the settings after closing the modal
    const handleSettingsSave = (settings) => {
        setSelectedSettings(settings);
    };

    useEffect(() => {
        loadSettingsFromLocalStorage(); // Load settings on component mount
    }, []);

    return (
        <>
            <Disclosure as="nav" className="bg-red-400 shadow-md">
                <div className="mx-auto px-2 sm:px-6 lg:px-20">
                    <div className="relative flex h-16 items-center justify-between">
                        {/* Mobile menu button */}
                        <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                            <Disclosure.Button className="inline-flex items-center justify-center p-2 text-white hover:bg-red-400 focus:outline-none">
                                {({ open }) => open ? (
                                    <FiX className="block h-6 w-6" aria-hidden="true" />
                                ) : (
                                    <FiMenu className="block h-6 w-6" aria-hidden="true" />
                                )}
                            </Disclosure.Button>
                        </div>

                        {/* Desktop Logo */}
                        <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                            <div className="sm:items-center">
                                <a href="/" className="cursor-pointer">
                                    <img
                                        alt="Your Company"
                                        src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=500"
                                        className="h-8 w-auto"
                                    />
                                </a>
                            </div>

                            {/* Navigation menu for desktop */}
                            <div className="hidden sm:ml-6 sm:block">
                                <div className="flex space-x-4">
                                    {navigation.map((item) => (
                                        <a
                                            key={item.name}
                                            href={item.href}
                                            className={classNames(
                                                item.current
                                                    ? 'bg-red-300 text-white'
                                                    : 'text-red-600 hover:bg-red-200 hover:text-red-600',
                                                'block w-full rounded-md px-3 py-2 text-left text-base font-medium flex items-center hover:text-red-600'
                                            )}
                                        >
                                            <item.icon className="mr-2 h-5 w-5" aria-hidden="true" />
                                            {item.name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right side icons */}
                        <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                            <div className="hidden sm:flex flex-col items-center">
                                {/* Display selected language, country, and currency instead of globe icon */}
                                <div className="text-white cursor-pointer" onClick={handleRegionClick}>
                                    {selectedSettings.country?.label && selectedSettings.currency?.label ? (
                                        `${selectedSettings.country.label}, ${selectedSettings.currency.label}`
                                    ) : (
                                        <FiGlobe className="h-6 w-6" aria-hidden="true" />
                                    )}
                                </div>

                            </div>

                            {isAuthenticated ? (
                                <>
                                    {/* Show the heart icon if the user is authenticated */}
                                    <button className="p-2 text-white hover:text-red-600 hidden sm:block">
                                        <FiHeart className="h-6 w-6" aria-hidden="true" />
                                    </button>

                                    {/* Show the user icon and navigate to the account page */}
                                    <button
                                        className="relative rounded-md px-3 py-2 text-white hover:bg-red-200 hover:text-red-600 hidden sm:inline-flex items-center"
                                        onClick={handleAccountClick}
                                    >
                                        <FiUser className="h-5 w-5 mr-2" aria-hidden="true" />
                                        Account
                                    </button>
                                </>
                            ) : (
                                // Show the login button if the user is not authenticated
                                <button
                                    className="relative rounded-md px-3 py-2 text-white hover:bg-red-200 hover:text-red-600 hidden sm:inline-flex items-center"
                                    onClick={handleLoginClick}
                                >
                                    <FiUser className="h-5 w-5 mr-2" aria-hidden="true" />
                                    Login
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <Disclosure.Panel className="sm:hidden">
                    <div className="space-y-1 px-2 pb-3 pt-2">
                        {navigation.map((item) => (
                            <Disclosure.Button
                                key={item.name}
                                as="a"
                                href={item.href}
                                className={classNames(
                                    item.current
                                        ? 'bg-red-300 text-white'
                                        : 'text-red-600 hover:bg-red-200 hover:text-red-800',
                                    'block w-full rounded-md px-3 py-2 text-left text-base font-medium flex items-center'
                                )}
                            >
                                <item.icon className="mr-2 h-5 w-5" aria-hidden="true" />
                                {item.name}
                            </Disclosure.Button>
                        ))}

                        {/* Region Button in Mobile Menu */}
                        <Disclosure.Button
                            as="button"
                            className="block w-full rounded-md px-3 py-2 text-white hover:bg-red-200 text-left text-base font-medium flex flex-row"
                            onClick={handleRegionClick}
                        >
                            Regional Settings
                        </Disclosure.Button>
                    </div>
                </Disclosure.Panel>
            </Disclosure>

            {/* Render LoginModal */}
            {isLoginModalOpen && <LoginModal isOpen={isLoginModalOpen} onClose={handleLoginModalClose} />}

            {/* Render LanguageRegionModal */}
            {isRegionModalOpen && (
                <LanguageRegionModal
                    isOpen={isRegionModalOpen}
                    onClose={handleRegionModalClose}
                    onSettingsSave={handleSettingsSave}
                />
            )}
        </>
    );
};

export default Header;
