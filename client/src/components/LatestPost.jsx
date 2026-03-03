import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

const LatestPost = () => {
  const [posts, setPosts] = useState([]);
     const [loading, setLoading] = useState(true);
  // 🔥 FETCH POSTS
  useEffect(() => {
    axios.get("http://localhost:3000/posts")
      .then((res) => {

        setPosts(res.data.posts || res.data);
        setLoading(false);
  
      })
      .catch((err) => {
        console.error("Failed to load posts", err);
        setLoading(false);
      });
  }, []);


  return (
    <section className="bg-white py-14 px-4">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">

        {/* LEFT — LATEST POST */}
        <div className="lg:col-span-2">

          {/* heading */}
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl font-serif italic text-gray-800">
              Latest Post
            </h2>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* post card */}
          <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">

            <img
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
              alt="Travel"
              className="w-full h-[340px] object-cover"
            />

            <div className="p-6">

              {/* meta */}
              <p className="text-xs text-gray-500 mb-2">
                Travel • July 15, 2019 • 👁 3k
              </p>

              {/* title */}
              <h3 className="text-2xl font-semibold text-gray-900">
                Fun Traveling Tips Even Briefly
              </h3>

              {/* desc */}
              <p className="text-gray-600 mt-3">
                Exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat. Duis aute irure dolor in reprehenderit in voluptate.
              </p>

              {/* button */}
              <button className="mt-5 bg-gray-900 text-white px-5 py-2 rounded-lg text-sm hover:bg-black transition">
                Read More →
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT — POPULAR POSTS */}
        <div>

          {/* sidebar title */}
          <div className="bg-amber-100 text-center py-2 text-sm font-semibold text-gray-700 mb-6 rounded">
            POPULAR POST
          </div>

          {/* list */}
          <div className="space-y-6">

            {/* item */}
            {posts.map((item) => (
              <div
                key={item}
                className="flex gap-4 items-center group cursor-pointer"
              >
                <img
                  src={item.image}
                  alt="popular"
                  className="w-24 h-20 object-cover rounded-lg"
                />

                <div>
                  <h4 className="text-sm font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                   {item.caption}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    July 15, 2019
                  </p>
                </div>
              </div>
            ))}

            {/* button */}
            <button className="mt-5 bg-gray-900 text-white px-5 py-2 rounded-lg text-sm hover:bg-black transition w-full">
              Read More →
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};

export default LatestPost;