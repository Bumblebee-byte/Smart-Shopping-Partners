import React from 'react';
import Link from 'next/link';
import HeroSection from '@/components/home/HeroSection';
import { client } from '@/sanity/lib/client';

export default async function HomePage() {
    // 1. FETCH YOUR DATA FROM SANITY
    const statsQuery = `*[_type == "companyStats"][0]`;
    const stats = await client.fetch(statsQuery);

    const heroQuery = `*[_type == "heroSlideshow"]`;
    const slides = await client.fetch(heroQuery);

    // 2. Set up variables for our dynamic text paragraphs with safe fallbacks
    const stores = stats?.stores || '105';
    const cities = stats?.cities || '42';

    return (
        // 'pt-28' is added here to ensure the content starts below the fixed header
        <main className="flex flex-col min-h-screen bg-[#0b1120] pt-28">

            {/* 3. HERO SECTION (Passing the Sanity data) */}
            <HeroSection stats={stats} slides={slides} />

            {/* --- THE "WHO WE ARE" TEASER --- */}
            <section className="w-full py-32 px-8 max-w-7xl mx-auto border-t border-gray-800">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="text-[10px] text-gray-500 tracking-[0.2em] mb-4 uppercase">The Vision</p>
                        <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
                            Redefining the <br /> retail landscape.
                        </h2>
                    </div>
                    <div>
                        <p className="text-gray-400 leading-relaxed mb-8">
                            We bridge the gap between global premium brands and the dynamic Indian market. By leveraging deep operational expertise and an expansive real estate network, we turn ambitious retail goals into nationwide realities across <span className="text-white font-bold">{cities} cities</span>.
                        </p>
                        <Link
                            href="/about"
                            className="inline-flex items-center text-xs text-white tracking-[0.2em] uppercase hover:text-gray-300 transition-colors group"
                        >
                            Discover Our Journey
                            <svg className="w-4 h-4 ml-3 hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* --- CORE VERTICALS / WHAT WE DO --- */}
            <section className="w-full py-32 bg-[#060a13] px-8 border-y border-gray-800">
                <div className="max-w-7xl mx-auto">
                    <p className="text-[10px] text-gray-500 tracking-[0.2em] mb-12 uppercase text-center">Core Expertise</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-10 border border-gray-800 hover:border-gray-500 transition-colors bg-[#0b1120] group cursor-pointer">
                            <h3 className="text-xl font-serif text-white mb-4">Franchise Operations</h3>
                            <p className="text-sm text-gray-400 leading-relaxed mb-8 line-clamp-3">
                                End-to-end management of premium brand outlets, ensuring absolute adherence to global standards across our network of <span className="text-white font-bold">{stores} stores</span>.
                            </p>
                            <div className="w-8 h-[1px] bg-gray-600 group-hover:w-16 group-hover:bg-white transition-all duration-300"></div>
                        </div>

                        <div className="p-10 border border-gray-800 hover:border-gray-500 transition-colors bg-[#0b1120] group cursor-pointer">
                            <h3 className="text-xl font-serif text-white mb-4">Real Estate Strategy</h3>
                            <p className="text-sm text-gray-400 leading-relaxed mb-8 line-clamp-3">
                                Securing high-footfall flagship locations and negotiating premium placements in top-tier malls and high streets nationwide.
                            </p>
                            <div className="w-8 h-[1px] bg-gray-600 group-hover:w-16 group-hover:bg-white transition-all duration-300"></div>
                        </div>

                        <div className="p-10 border border-gray-800 hover:border-gray-500 transition-colors bg-[#0b1120] group cursor-pointer">
                            <h3 className="text-xl font-serif text-white mb-4">Brand Management</h3>
                            <p className="text-sm text-gray-400 leading-relaxed mb-8 line-clamp-3">
                                Protecting and elevating brand equity through localized marketing, strict visual merchandising, and inventory optimization.
                            </p>
                            <div className="w-8 h-[1px] bg-gray-600 group-hover:w-16 group-hover:bg-white transition-all duration-300"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- THE FINAL CTA --- */}
            <section className="w-full py-40 px-8 max-w-4xl mx-auto text-center">
                <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">
                    Ready to scale <br /> your brand?
                </h2>
                <p className="text-gray-400 mb-12 max-w-xl mx-auto text-sm md:text-base">
                    Partner with India's most trusted international retail network. Let's discuss your expansion strategy.
                </p>
                <Link
                    href="/contact"
                    className="inline-block border border-white px-8 py-4 text-xs tracking-[0.2em] text-white uppercase hover:bg-white hover:text-black transition-colors"
                >
                    Partner With Us
                </Link>
            </section>

        </main>
    );
}