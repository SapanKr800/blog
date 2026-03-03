import React from 'react'
import { useState, useEffect } from "react";

const navLinks = [
    { label: "Home", href: "#" },
    { label: "Articles", href: "#" },
    { label: "Categories", href: "#" },
    { label: "About", href: "#" },
    { label: "Contact", href: "#" },
];

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);


    return (
        <>


            <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
            
                <link
                    href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500&display=swap"
                    rel="stylesheet"
                />

        
                <style>{`@keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}`}</style>

                <nav
                    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                        ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
                        : "bg-white border-b border-gray-100"
                        }`}
                >
                    <div className="max-w-7xl mx-auto flex items-center justify-between h-16">

                        {/* ── Brand ── */}
                        <a
                            href="#"
                            className="text-2xl font-bold text-gray-900 tracking-tight no-underline"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            Inkwell<span className="text-orange-700">.</span>
                        </a>

                        {/* ── Desktop nav links ── */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className={[
                                        // layout & type
                                        "relative pb-0.5 text-[0.9rem] font-medium tracking-wide no-underline",
                                        // default color + hover
                                        "text-gray-700 hover:text-orange-700 transition-colors duration-200",
                                        // underline pseudo-element via Tailwind arbitrary-variant
                                        "after:content-[''] after:absolute after:left-0 after:-bottom-0.5",
                                        "after:h-0.5 after:w-0 after:bg-orange-700",
                                        "after:transition-[width] after:duration-[250ms] after:ease-in-out",
                                        "hover:after:w-full",
                                    ].join(" ")}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>

                        {/* ── Desktop CTAs ── */}
                        <div className="hidden md:flex items-center gap-3">
                            <a
                                href="#"
                                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors px-3 py-1.5 no-underline"
                            >
                                Sign in
                            </a>
                           
                        </div>

                        {/* ── Hamburger ── */}
                        <button
                            onClick={() => setMenuOpen((v) => !v)}
                            className="md:hidden flex flex-col justify-center items-center gap-1.5 w-9 h-9 rounded focus:outline-none cursor-pointer"
                            aria-label="Toggle menu"
                        >
                            {/* Line 1 — rotates to top arm of × */}
                            <span
                                className="block w-[22px] h-[2px] bg-gray-700 rounded-sm transition-transform duration-300"
                                style={menuOpen ? { transform: "translateY(6px) rotate(45deg)" } : {}}
                            />
                            {/* Line 2 — fades out */}
                            <span
                                className={`block w-[22px] h-[2px] bg-gray-700 rounded-sm transition-opacity duration-300 ${menuOpen ? "opacity-0" : "opacity-100"
                                    }`}
                            />
                            {/* Line 3 — rotates to bottom arm of × */}
                            <span
                                className="block w-[22px] h-[2px] bg-gray-700 rounded-sm transition-transform duration-300"
                                style={menuOpen ? { transform: "translateY(-6px) rotate(-45deg)" } : {}}
                            />
                        </button>
                    </div>

                    {/* ── Mobile drawer ── */}
                    {menuOpen && (
                        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg animate-[slideDown_0.25s_ease_forwards]">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="block px-6 py-3 text-base font-medium text-gray-700 border-b border-gray-100 hover:bg-orange-50 hover:text-orange-700 transition-colors duration-150 no-underline"
                                >
                                    {link.label}
                                </a>
                            ))}

                            <div className="flex gap-3 px-5 py-4">
                                <a
                                    href="#"
                                    className="flex-1 text-center text-sm font-medium text-gray-700 border border-gray-300 hover:border-gray-500 rounded-full py-2 no-underline transition-colors"
                                >
                                    Sign in
                                </a>

                            </div>
                        </div>
                    )}
                </nav>


            </div>

        </>
    )
}

export default Navbar