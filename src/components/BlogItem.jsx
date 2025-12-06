import React, { useState } from 'react';
import { Link } from "react-router-dom";
import Navbar from './Navbar.jsx';
import Card from './Card.jsx'
import Footer from '../Footer.jsx';
import Loader from './Loader.jsx';

export default function BlogItem({ posts }) {
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 5;
    
    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
    
    const totalPages = Math.ceil(posts.length / postsPerPage);
    
    console.log(posts);
    
    return (
        <>
            <div className="bg-gray-100 min-h-screen">
                <Navbar />
                <Card data={posts} />

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 py-8">
                    {!posts ? <Loader /> : currentPosts.map((item) => (
                        <div key={item.id} className="bg-gray-900 p-8 flex flex-col justify-center items-center text-center border-l-5 border-[#f43f5e]">
                            <div className="text-xl text-gray-50 font-pj mb-2">
                                <Link to={`/posts/${item.id}`}>{item.title}</Link>
                                
                            </div>
                        </div>
                    ))}

                </div>
                
                <div className="flex justify-center items-center gap-4 py-8">
                    <button 
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="hidden sm:block px-4 py-2 bg-gray-800 text-gray-50 rounded-lg font-pj disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors"
                    >
                        Previous
                    </button>
                    
                    <div className="flex gap-2">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`px-3 py-2 rounded-lg font-pj transition-colors ${
                                    currentPage === page
                                        ? 'bg-gray-100 text-gray-900 border-2 border-gray-900'
                                        : 'bg-gray-800 text-gray-50 hover:bg-gray-700'
                                }`}
                            >
                                {page}
                            </button>
                        ))}
                    </div>
                    
                    <button 
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="hidden sm:block px-4 py-2 bg-gray-800 text-gray-50 rounded-lg font-pj disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors"
                    >
                        Next
                    </button>
                </div>
            </div>
            <Footer />
        </>
    );
}