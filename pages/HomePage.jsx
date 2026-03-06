
import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="relative min-h-screen bg-slate-900 text-white flex flex-col overflow-hidden">
            {/* Dynamic Background Elements */}
            <div className="absolute top-0 right-0 -mr-64 -mt-20 w-[60rem] h-[60rem] rounded-full bg-brand-500 opacity-20 blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-64 -mb-20 w-[50rem] h-[50rem] rounded-full bg-indigo-500 opacity-20 blur-[100px] pointer-events-none"></div>

            <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                }}
            ></div>

            <header className="absolute top-0 left-0 right-0 z-20 p-6">
                <nav className="container mx-auto flex justify-end items-center space-x-4 md:space-x-8">
                    <Link to="/admin-login" className="font-semibold text-sm md:text-base tracking-widest uppercase text-gray-300 hover:text-white transition-colors duration-300">ADMIN</Link>
                    <Link to="/login" className="font-semibold text-sm md:text-base tracking-widest uppercase text-gray-300 hover:text-white transition-colors duration-300">USER</Link>
                    <Link to="/track-disaster" className="font-semibold text-sm md:text-base tracking-widest uppercase bg-brand-600 hover:bg-brand-500 text-white px-5 py-2.5 rounded-full transition-all duration-300 shadow-lg shadow-brand-500/30">Track Disaster</Link>
                </nav>
            </header>

            <main className="flex-1 flex items-center justify-center z-10 px-4">
                <div className="text-center max-w-5xl">
                    <div className="inline-block animate-fade-in-down mb-6">
                        <span className="bg-white/10 text-brand-200 border border-white/20 uppercase tracking-widest text-xs font-bold px-4 py-1.5 rounded-full backdrop-blur-sm">Official Platform</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 animate-fade-in-down bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-gray-400">
                        POST CALAMITY <br className="hidden md:block" /> MANAGEMENT PORTAL
                    </h1>
                    <p className="text-xl md:text-3xl text-gray-400 mb-12 animate-fade-in-up font-light max-w-3xl mx-auto leading-relaxed">
                        Coordination, verified relief, and transparent recovery. We are there for you when it matters most.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                        <Link to="/register" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                            Get Assistance
                        </Link>
                        <Link to="/donate" className="w-full sm:w-auto px-8 py-4 bg-brand-600/20 border border-brand-500/50 text-white font-bold rounded-full hover:bg-brand-600/40 transition-all backdrop-blur-sm hover:-translate-y-1">
                            Donate to Relief
                        </Link>
                    </div>
                </div>
            </main>

            <footer className="absolute bottom-0 left-0 right-0 p-6 z-10 text-center">
                <p className="text-sm text-gray-500 font-medium tracking-wide">
                    © 2024 Post Calamity Management Portal. All rights reserved.
                </p>
            </footer>

            <style>{`
        @keyframes fade-in-down {
            0% {
                opacity: 0;
                transform: translateY(-20px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }
        @keyframes fade-in-up {
            0% {
                opacity: 0;
                transform: translateY(20px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .animate-fade-in-down {
            animation: fade-in-down 0.8s ease-out forwards;
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.8s ease-out 0.4s forwards;
            opacity: 0;
        }
        `}</style>
        </div>
    );
};

export default HomePage;
