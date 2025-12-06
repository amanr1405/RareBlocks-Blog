import React from "react";
import { Link } from "react-router-dom";

export default function Error() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-4">

            <h1 className="text-[120px] font-extrabold text-transparent bg-clip-text bg-white">
                404
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-6">
                Oops! Page Not Found.
            </p>

            <Link to= "/"
                className="block px-4 py-2 text-base font-semibold text-gray-100 border border-gray-100 
                rounded-lg hover:bg-white hover:text-gray-900 transition-all duration-200"
                role="button"
            >
                Back to Home
            </Link>
        </div>
    );
}
