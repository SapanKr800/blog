import React, { useEffect, useState } from "react";
import axios from "axios";

const HeroBlog = () => {
    const [posts, setPosts] = useState([]);
    const [active, setActive] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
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

    // ✅ only first 4 posts
    const visiblePosts = posts.slice(0, 4);

    // 🔄 autoplay infinite
    useEffect(() => {
        if (isPaused || visiblePosts.length === 0) return;

        const timer = setInterval(() => {
            setActive((prev) => (prev + 1) % visiblePosts.length);
        }, 3500);

        return () => clearInterval(timer);
    }, [isPaused, visiblePosts.length]);

    // 🎯 next 3 posts
    const getNextThree = () => {
        const result = [];
        for (let i = 1; i <= 3; i++) {
            result.push(
                visiblePosts[(active + i) % visiblePosts.length]
            );
        }
        return result;
    };

    // 🛑 loading guard
    if (loading || visiblePosts.length === 0) {
        return (
            <div className="py-20 text-center text-gray-500">
                Loading posts...
            </div>
        );
    }

    return (
        <section className="py-10 px-4 mt-10">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6">

                {/* 🔥 BIG CARD */}
                <div
                    className="lg:col-span-2 relative overflow-hidden rounded-2xl group"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <img
                        src={visiblePosts[active].image}
                        alt=""
                        className="w-full h-[420px] object-cover transition-all duration-700 ease-in-out group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    <div className="absolute bottom-0 p-8 text-white">
                        <span className="bg-orange-400 text-xs font-semibold px-3 py-1 rounded-full">
                            {visiblePosts[active].tag}
                        </span>

                        <h2 className="mt-4 text-2xl md:text-3xl font-bold max-w-xl">
                            {visiblePosts[active].caption}
                        </h2>

                        {visiblePosts[active].desc && (
                            <p className="mt-3 text-sm text-gray-200 max-w-lg">
                                {visiblePosts[active].desc}
                            </p>
                        )}
                    </div>
                </div>

                {/* 📦 RIGHT CARDS */}
                <div className="flex flex-col gap-6">
                    {getNextThree().map((item) => {
                        const index = visiblePosts.findIndex(
                            (p) => p.id === item.id
                        );

                        return (
                            <div
                                key={item.id}
                                onClick={() => setActive(index)}
                                className="relative overflow-hidden rounded-2xl group cursor-pointer"
                            >
                                <img
                                    src={item.image}
                                    alt=""
                                    className="w-full h-[130px] object-cover transition-all duration-500 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-black/40" />

                                <div className="absolute bottom-0 p-3 text-white">
                                    <h3 className="font-semibold text-sm leading-tight line-clamp-2">
                                        {item.caption}
                                    </h3>

                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default HeroBlog;