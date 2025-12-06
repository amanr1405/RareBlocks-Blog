import React from 'react';
import { useState, useEffect } from 'react';
import BlogItem from './components/BlogItem.jsx';

export default function Post(){
    const [post, setPost] = useState([]);

    useEffect(() => {
        fetch('https://dummyjson.com/posts')
            .then(response => response.json())
            .then(data => setPost(data.posts))
    }, []);
    return(<>
            <BlogItem posts={post}/>
    </>);
}