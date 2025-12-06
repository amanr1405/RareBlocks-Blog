import React, { useState } from 'react';
import './components.css';
import { Link } from 'react-router-dom';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <div className="overflow-x-hidden">
                <header className="relative py-4 md:py-6">
                    <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                        <div className="relative flex items-center justify-between">
                            <div className="shrink-0">
                                <Link to="/" title="" className="flex rounded outline-none">
                                    <img className="w-auto h-8" src="https://d33wubrfki0l68.cloudfront.net/682a555ec15382f2c6e7457ca1ef48d8dbb179ac/f8cd3/images/logo.svg" alt="" />
                                </Link>
                            </div>

                            <div className="flex lg:hidden">
                                <button
                                    type="button"
                                    className="text-gray-900"
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                >
                                    <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16"></path>
                                    </svg>
                                </button>
                            </div>

                            <div className="hidden lg:absolute lg:inset-y-0 lg:flex lg:items-center lg:justify-center lg:space-x-12 lg:-translate-x-1/2 lg:left-1/2">
                                <Link to="/allposts" title="" className="text-base font-medium text-gray-900 transition-all duration-200  "> Blogs </Link>

                                <a href="#" title="" className="text-base font-medium text-gray-900 transition-all duration-200 "> Community Groups </a>

                                <a href="#" title="" className="text-base font-medium text-gray-900 transition-all duration-200 "> Support </a>
                            </div>

                            <div className="hidden lg:flex lg:items-center lg:justify-center lg:space-x-10">


                                <a
                                    href="#"
                                    title=""
                                    className="px-5 py-2 text-base font-semibold leading-7 text-gray-900 transition-all duration-200 bg-transparent border border-gray-900 rounded-xl font-pj focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 hover:bg-gray-900 hover:text-white focus:bg-gray-900 focus:text-white"
                                    role="button"
                                >
                                    Join community
                                </a>
                            </div>
                        </div>
                    </div>
                </header>

                {isMenuOpen && (
                    <nav className="lg:hidden bg-white border-b border-gray-200">
                        <div className="px-4 py-4 space-y-3">
                            <Link to="/allposts" className="block px-4 py-2 text-base font-medium text-gray-900 transition-all duration-200 rounded hover:bg-gray-100">
                                Blogs
                            </Link>
                            <a href="#" className="block px-4 py-2 text-base font-medium text-gray-900 transition-all duration-200 rounded hover:bg-gray-100">
                                Community Groups
                            </a>
                            <a href="#" className="block px-4 py-2 text-base font-medium text-gray-900 transition-all duration-200 rounded hover:bg-gray-100">
                                Support
                            </a>
                            <a
                                href="#"
                                className="block px-4 py-2 text-base font-semibold text-gray-900 border border-gray-900 rounded-xl hover:bg-gray-900 hover:text-white transition-all duration-200"
                                role="button"
                            >
                                Join community
                            </a>
                        </div>
                    </nav>
                )}
            </div>
        </>
    );


}

export default Navbar;