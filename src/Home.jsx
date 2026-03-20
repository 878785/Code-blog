import React, { useEffect, useState } from "react";

const Home = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("https://dev.to/api/articles")
      .then((res) => res.json())
      .then((data) => setBlogs(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white px-6 py-10">

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent animate-pulse">
        🚀 Latest Blogs
      </h1>

      {/* Cards */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white/10 backdrop-blur-lg rounded-2xl overflow-hidden shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300 group"
          >

            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={blog.cover_image || "https://picsum.photos/500/250"}
                alt="blog"
                className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-5">

              <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-400 transition">
                {blog.title}
              </h3>

              <p className="text-gray-300 text-sm mb-4">
                {blog.description
                  ? blog.description.slice(0, 100) + "..."
                  : "No description available"}
              </p>

              {/* Button */}
              <a
                href={blog.canonical_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:scale-105 transition duration-300 shadow-md"
              >
                Read More →
              </a>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Home;