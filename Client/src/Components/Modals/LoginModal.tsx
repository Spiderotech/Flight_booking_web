import React, { useState } from 'react';
import Login from './Logincomponent';
import Register from './Registercomponent';

const LoginModal = ({ isOpen, onClose }) => {
    const [showLogin, setShowLogin] = useState(true);  // State to toggle between login and register

    if (!isOpen) return null;  // Don't render if modal is not open

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
                <button onClick={onClose} className="absolute  text-gray-500 hover:text-gray-800">
                    &times; {/* Close button */}
                </button>
                {showLogin ? (
                    <>
                        <Login /> {/* Render Login Form */}
                        <p className="mt-4 text-center">
                            Don't have an account?{' '}
                            <button onClick={() => setShowLogin(false)} className="text-indigo-600 hover:underline">
                                Sign up
                            </button>
                        </p>
                    </>
                ) : (
                    <>
                        <Register /> {/* Render Register Form */}
                        <p className="mt-4 text-center">
                            Already have an account?{' '}
                            <button onClick={() => setShowLogin(true)} className="text-indigo-600 hover:underline">
                                Log in
                            </button>
                        </p>
                    </>
                )}
            </div>
        </div>
    );
};

export default LoginModal;
