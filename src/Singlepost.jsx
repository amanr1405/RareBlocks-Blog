import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "./components/Loader.jsx";
import Footer from "./Footer.jsx";
import Navbar from "./components/Navbar.jsx";

export default function SinglePost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://dummyjson.com/posts/${id}`)
      .then(res => res.json())
      .then(data => setPost(data));
  }, [id]);

  if (!post) return <Loader />;

  return (
    <>
      <Navbar />
      <div className="flex justify-center items-center min-h-screen bg-gray-900">
        <div className="bg-gray-800 rounded-xl m-5 shadow-lg p-8 max-w-xl w-full relative">
          <h1 className="text-3xl font-bold text-gray-50 mb-4 font-pj">{post.title}</h1>
          <p className="text-base text-gray-200 font-inter mb-2">{post.body}</p>
          <div className="mt-4 text-sm text-gray-400">Article No: {post.id}</div>

          <button
            onClick={() => navigate(-1)}
            className="absolute bottom-4 right-4 bg-gray-700 hover:bg-gray-600 text-white rounded-full p-2 transition-colors"
            title="Go back"
          >
            <svg
              className="w-6 h-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}
