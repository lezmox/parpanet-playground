"use client";

import { useState, useEffect, useRef } from "react";

const navLinks = [
    { name: "Koti", href: "/parpanet/", notNewTab: true },
    { name: "ParpaGames", href: "/parpagames/", notNewTab: true, customstyle: "font-semibold text-yellow-300 hover:text-yellow-200" },
    { name: "ParpaSpots", href: "https://www.parpa.tech/parpanet/map/" },
    { name: "Junat", href: "/parpanet/junat/", notNewTab: true },
    { name: "Bussit", href: "/parpanet/bussit/", notNewTab: true },
    { name: "Koulu Loppuu", href: "/parpanet/koululoppuu/", notNewTab: true },
    { name: "Kello Tikittää", href: "/parpanet/kellotikittaa/", notNewTab: true },
    { name: "Kelikamerat", href: "/parpanet/kelikamerat/", notNewTab: true },
    { name: "ParpaWiki", href: "https://parpawiki.vercel.app" },
    { name: "ParpaFood", href: "https://parpafood.vercel.app" },
    { name: "FMHY.net", href: "https://fmhy.net/" },
    { name: "Pärpätin oma viestialusta", href: "https://chatergosto.onrender.com/", customstyle: "hover:text-cyan-400" },
    { name: "Ergoston Kotisivut", href: "https://ergosto.vercel.app/", customstyle: "hover:text-red-400" },
];

export default function Navbar() {
    const MAX_VISIBLE = 8;
    const navRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const visibleLinks = navLinks.slice(0, MAX_VISIBLE);
    const overflowLinks = navLinks.slice(MAX_VISIBLE);
    const [hamburgerOpen, setHamburgerOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    


    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setHamburgerOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <>
            <nav className="sticky top-0 z-50 backdrop-blur-md bg-gray-800/80 border-b border-gray-800/50 font-sans overflow-visible">
                <div className="max-w-6xl mx-auto px-6 px-2 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <a
                        href="/parpanet/"
                        className="text-2xl mr-6 font-bold bg-blue-200 bg-clip-text text-transparent hover:text-white hover:scale-105 transition-all duration-200 shrink-0"
                    >
                        Parpanet
                    </a>

                    {/* Right section */}
                    <div className="flex items-center gap-2 min-w-0">

                        {/* Desktop links - overflow:hidden so they clip, invisible keeps layout for measurement */}
                        <div className="hidden lg:flex items-center gap-6 min-w-0 mr-2 mt-[1px]">
                            {visibleLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    target={link.notNewTab ? undefined : "_blank"}
                                    rel={link.notNewTab ? "preload" : "noopener noreferrer"}
                                    className={`text-gray-300 text-center whitespace-nowrap transition-colors duration-300 hover:text-blue-400 shrink-0
                                    ${overflowLinks.includes(link) ? "invisible pointer-events-none" : ""}
                                    ${link.customstyle || ""}`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>

                        {/* Desktop overflow hamburger */}
                        {overflowLinks.length > 0 && (
                            <div ref={dropdownRef} className="relative hidden lg:block shrink-0">
                                <button
                                    className="text-gray-300 hover:text-white text-xl px-2 py-1 rounded hover:bg-gray-700 transition-colors cursor-pointer w-9"
                                    onClick={() => setHamburgerOpen(!hamburgerOpen)}
                                >
                                    {hamburgerOpen ? "✕" : "☰"}
                                </button>
                                {hamburgerOpen && (
                                    <div className="absolute right-0 top-full mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-xl py-1 min-w-48 z-50">
                                        {overflowLinks.map((link) => (
                                            <a
                                                key={link.name}
                                                href={link.href}
                                                target={link.notNewTab ? undefined : "_blank"}
                                                rel={link.notNewTab ? "preload" : "noopener noreferrer"}
                                                className={`block px-4 py-2 text-gray-300 hover:text-blue-400 hover:bg-gray-700 text-sm transition-colors ${link.customstyle || ""}`}
                                                onClick={() => setHamburgerOpen(false)}
                                            >
                                                {link.name}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Mobile hamburger */}
                        <button
                            className="lg:hidden text-xl text-gray-300 px-2"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? "✕" : "☰"}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden border-t border-gray-800 px-6 py-4 space-y-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                target={link.notNewTab ? undefined : "_blank"}
                                rel={link.notNewTab ? "preload" : "noopener noreferrer"}
                                className={`block text-gray-300 hover:text-blue-400 transition-colors duration-300 ${link.customstyle || ""}`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                )}
            </nav>
        </>
    );
}