import React, { useState, useEffect } from 'react';

// 'https://jsonplaceholder.typicode.com/posts'

const App = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!res.ok) {
          throw new Error('Failed to fetch posts');
        }
        const data = await res.json();
        console.log(data);
        setPosts(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div>
      <h3>Posts</h3>
      {posts.map((val) => (
        <li key={val.id}>
          <h4>{val.title}</h4>
          <p>{val.body}</p>
        </li>
      ))}
    </div>
  );
};

export default App;
