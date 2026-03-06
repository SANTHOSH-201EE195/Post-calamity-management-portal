
import React from 'react';
import { Link } from 'react-router-dom';

const AuthLayout = ({ title, subtitle, children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-brand-100 opacity-50 blur-3xl z-0 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-brand-200 opacity-40 blur-3xl z-0 pointer-events-none"></div>

            <div className="flex-grow flex items-center justify-center p-4 z-10">
                <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
                    <div className="w-full md:w-2/5 bg-gradient-to-br from-brand-600 to-brand-800 text-white p-8 sm:p-12 flex flex-col justify-center items-start relative overflow-hidden">
                        {/* Decorative pattern */}
                        <div className="absolute top-0 right-0 opacity-10 w-64 h-64 transform translate-x-1/3 -translate-y-1/3 rounded-full bg-white"></div>
                        <div className="absolute bottom-0 left-0 opacity-10 w-48 h-48 transform -translate-x-1/3 translate-y-1/3 rounded-full bg-white"></div>

                        <h1 className="text-4xl font-extrabold mb-3 tracking-tight relative z-10">{title}</h1>
                        <p className="text-brand-100 text-lg mb-8 leading-relaxed relative z-10">{subtitle}</p>
                        <div className="w-16 h-1.5 bg-brand-400 rounded-full mb-10 relative z-10"></div>
                        <Link
                            to="/"
                            className="text-white font-semibold border-2 border-white/30 backdrop-blur-sm py-3 px-8 rounded-full hover:bg-white hover:text-brand-700 transition-all duration-300 shadow-sm relative z-10 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                        >
                            Back to Home
                        </Link>
                    </div>
                    <div className="w-full md:w-3/5 p-8 sm:p-12 bg-white">
                        {children}
                    </div>
                </div>
            </div>
            <footer className="text-center py-4 text-gray-400">
                Copyright © Post Calamity Management Portal
            </footer>
        </div>
    );
};

export default AuthLayout;
