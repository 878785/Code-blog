import React, { useEffect, useState } from 'react';

const Card = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("https://dev.to/api/articles")
      .then(res => res.json())
      .then(data => setBlogs(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className='Cards'>
      {blogs.map((blog) => (
        <div className="card" key={blog.id}>
          <img 
               src={blog.cover_image || "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&w=300&h=200&fit=crop"} 
               alt="" 
             />
          <h3>{blog.title}</h3>
          <p>{blog.description}</p>
         <button 
            onClick={() => window.open(blog.canonical_url, "_blank")} 
            className="Read-more"
          >
               Read more
             </button>
        </div>
      ))}
    </div>      
  );
};

export default Card;