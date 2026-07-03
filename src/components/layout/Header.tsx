"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    // Adds a sleek background to the header when the user scrolls down
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Navigation Links
    const navLinks = [
        { name: 'About', href: '/about' },
        { name: 'Brands', href: '/brands' },
        { name: 'Verticals', href: '/verticals' },
        { name: 'Stores', href: '/stores' },
        { name: 'Partner', href: '/contact?tab=partner' },
        { name: 'Careers', href: '/careers' },
        { name: 'News', href: '/news' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <>
            <header
                className={`fixed top-0 w-full z-50 transition-all duration-300 ${
                    isScrolled ? 'bg-[#0b1120]/95 backdrop-blur-md py-4 border-b border-gray-800' : 'bg-transparent py-6'
                }`}
            >
                <div className="max-w-[1400px] mx-auto px-20 flex items-center justify-between">

                    {/* --- LOGO --- */}
                    <Link href="/" className="flex flex-col group">
            <span className="text-xl md:text-2xl font-serif font-bold text-white tracking-wide group-hover:text-gray-300 transition-colors">
              SMART SHOPPING
            </span>
                        <span className="text-[7px] text-gray-400 tracking-[0.3em] uppercase mt-1">
              Retail • Franchise • Lifestyle
            </span>
                    </Link>

                    {/* --- DESKTOP NAVIGATION --- */}
                    <nav className="hidden xl:flex items-center space-x-8">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href.split('?')[0];

                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`text-[13px] uppercase tracking-[0.2em] transition-colors hover:text-white ${
                                        isActive ? 'text-white font-bold' : 'text-gray-400'
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* --- CTA BUTTON --- */}
                    <div className="hidden xl:block">
                        <Link
                            href="/contact?tab=partner"
                            className="border border-gray-600 text-white px-6 py-3 text-[10px] uppercase tracking-[0.2em] hover:bg-white hover:text-black hover:border-white transition-all"
                        >
                            Partner With Us
                        </Link>
                    </div>

                    {/* --- MOBILE MENU TOGGLE --- */}
                    <button
                        className="xl:hidden text-white p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>

                </div>

                {/* --- MOBILE DROPDOWN MENU --- */}
                {mobileMenuOpen && (
                    <div className="xl:hidden absolute top-full left-0 w-full bg-[#0b1120] border-b border-gray-800 flex flex-col items-center py-8 space-y-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-xs uppercase tracking-[0.2em] text-gray-300 hover:text-white transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="/contact?tab=partner"
                            onClick={() => setMobileMenuOpen(false)}
                            className="border border-white text-white px-8 py-4 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all mt-4"
                        >
                            Partner With Us
                        </Link>
                    </div>
                )}
            </header>

            {/* --- THE MAGIC FIX: GLOBAL SPACER --- */}
            {/* If we are NOT on the homepage, insert an invisible block to push content down */}
            {pathname !== '/' && (
                <div className="w-full h-28 md:h-32 pointer-events-none invisible"></div>
            )}
        </>
    );
}