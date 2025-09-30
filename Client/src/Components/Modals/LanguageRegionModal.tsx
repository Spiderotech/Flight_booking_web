import React, { useState, useEffect } from 'react';
import { Dialog } from '@headlessui/react';
import Select from 'react-select';
import countries from 'world-countries';
import currencyCodes from 'currency-codes';

const LanguageRegionModal = ({ isOpen, onClose, onSettingsSave }) => {
    const [language, setLanguage] = useState(null);
    const [country, setCountry] = useState(null);
    const [currency, setCurrency] = useState(null);

    // Extracting countries, languages, and currencies from the data
    const countryOptions = countries.map((country) => ({
        value: country.cca2,
        label: country.name.common,
    }));

    const languageOptions = countries
        .flatMap((country) => Object.values(country.languages))
        .map((lang) => ({
            value: lang,
            label: lang, // This extracts the language name
        }));

    const currencyOptions = currencyCodes.codes().map((code) => ({
        value: code,
        label: `${code} - ${currencyCodes.code(code).currency}`,
    }));

    // Load settings from localStorage when the modal is opened
    useEffect(() => {
        if (isOpen) {
            const storedLanguage = JSON.parse(localStorage.getItem('selectedLanguage'));
            const storedCountry = JSON.parse(localStorage.getItem('selectedCountry'));
            const storedCurrency = JSON.parse(localStorage.getItem('selectedCurrency'));

            if (storedLanguage) setLanguage(storedLanguage);
            if (storedCountry) setCountry(storedCountry);
            if (storedCurrency) setCurrency(storedCurrency);
        }
    }, [isOpen]);

    const handleSave = () => {
        // Save selected options to localStorage
        localStorage.setItem('selectedLanguage', JSON.stringify(language));
        localStorage.setItem('selectedCountry', JSON.stringify(country));
        localStorage.setItem('selectedCurrency', JSON.stringify(currency));
        
        // Pass the selected settings to the parent component
        onSettingsSave({ language, country, currency });

        // Close modal
        onClose();
    };

    return (
        <Dialog open={isOpen} onClose={onClose} className="fixed z-10 inset-0 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen px-4">
                <div className="relative bg-white rounded-lg shadow-xl max-w-sm w-full p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold">Regional settings</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
                    </div>

                    <div className="space-y-4">
                        {/* Language */}
                        <div>
                            <label className="block text-gray-700 font-medium">Language</label>
                            <Select
                                value={language}
                                onChange={(selectedOption) => setLanguage(selectedOption)}
                                options={languageOptions}
                                placeholder="Select Language"
                            />
                        </div>

                        {/* Country / Region */}
                        <div>
                            <label className="block text-gray-700 font-medium">Country / Region</label>
                            <Select
                                value={country}
                                onChange={(selectedOption) => setCountry(selectedOption)}
                                options={countryOptions}
                                placeholder="Select Country"
                            />
                        </div>

                        {/* Currency */}
                        <div>
                            <label className="block text-gray-700 font-medium">Currency</label>
                            <Select
                                value={currency}
                                onChange={(selectedOption) => setCurrency(selectedOption)}
                                options={currencyOptions}
                                placeholder="Select Currency"
                            />
                        </div>

                        {/* Action Buttons */}
                        <div className="flex justify-between mt-6">
                            <button
                                onClick={handleSave}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-500"
                            >
                                Save
                            </button>
                            <button
                                onClick={onClose}
                                className="bg-gray-300 text-black px-4 py-2 rounded-lg hover:bg-gray-400"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Dialog>
    );
};

export default LanguageRegionModal;
