import React from "react";
import './components.css';

export default function Card({ data }) {

    return (
        <>
            <section className="py-12  bg-gray-900 sm:py-16 lg:py-20">
                <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl mt-20 mb-20 font-bold leading-tight text-gray-50 sm:text-4xl xl:text-5xl font-pj">Explore All Posts!</h2>
                        <p className="mt-4 text-base leading-7 text-gray-100 sm:mt-8 font-pj shadow-2x">Find articles on your niche and much more. Bookmark this page and never miss any new updates from us.</p>
                    </div>
                </div>
            </section>

        </>

    );

}