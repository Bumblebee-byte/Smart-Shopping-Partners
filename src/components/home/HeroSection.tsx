"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { urlFor } from '@/sanity/lib/image';

interface HeroProps {
    stats?: any;
    slides?: any[];
}

export default function HeroSection({ stats, slides }: HeroProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const heroDocument = slides && slides.length > 0 ? slides[0] : null;
    const imageArray = heroDocument?.slides || heroDocument?.images || heroDocument?.heroImages || [];

    useEffect(() => {
        if (imageArray.length <= 1) return;

        const intervalId = setInterval(() => {
            setCurrentIndex((prevIndex) =>
                prevIndex === imageArray.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);

        return () => clearInterval(intervalId);
    }, [imageArray.length]);

    const backgroundImageUrl = imageArray.length > 0
        ? urlFor(imageArray[currentIndex]).url()
        : '';

    const stores = stats?.stores || '30';
    const brands = stats?.brands || '4';
    const cities = stats?.cities || '20';
    const footfalls = stats?.footfalls || '42 Lakhs+';

    return (
        <section className="relative w-full h-screen min-h-[600px] flex flex-col justify-end">

            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
                style={{
                    backgroundImage: backgroundImageUrl ? `url(${backgroundImageUrl})` : 'none',
                    backgroundColor: '#0b1120'
                }}
            >
                <div className="absolute inset-0 bg-[#0b1120]/70"></div>
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-32">
                <p className="text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-6">
                    India's Premier Retail Growth Partner
                </p>
                <h1 className="text-6xl md:text-8xl font-serif text-white leading-[1.1] mb-8 drop-shadow-lg">
                    Think Beyond.<br />Metros.
                </h1>
                <p className="text-gray-400 max-w-2xl leading-relaxed mb-10 text-sm md:text-base drop-shadow-md">
                    Building curated universes of global prestige. We bridge the gap between premium international brands and India's fastest-growing retail markets.
                </p>
                <Link
                    href="/portfolio"
                    className="inline-flex items-center justify-center bg-white text-black px-8 py-4 text-xs tracking-[0.2em] font-bold uppercase hover:bg-gray-200 transition-colors"
                >
                    View Portfolio <span className="ml-2">→</span>
                </Link>

                {/* Notice the fix here: (_: any, idx: number) */}
                {imageArray.length > 1 && (
                    <div className="flex space-x-2 mt-12">
                        {imageArray.map((_: any, idx: number) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                                    currentIndex === idx ? 'bg-white w-6' : 'bg-gray-600 hover:bg-gray-400'
                                }`}
                                aria-label={`Go to slide ${idx + 1}`}
                            />
                        ))}
                    </div>
                )}
            </div>

            <div className="relative z-10 w-full border-t border-gray-800 bg-[#0b1120]/90 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <h4 className="text-3xl font-serif text-white mb-2">{stores}</h4>
                        <p className="text-[9px] text-gray-500 tracking-[0.2em] uppercase">Stores</p>
                    </div>
                    <div>
                        <h4 className="text-3xl font-serif text-white mb-2">{brands}</h4>
                        <p className="text-[9px] text-gray-500 tracking-[0.2em] uppercase">Brand Partners</p>
                    </div>
                    <div>
                        <h4 className="text-3xl font-serif text-white mb-2">{cities}</h4>
                        <p className="text-[9px] text-gray-500 tracking-[0.2em] uppercase">Cities</p>
                    </div>
                    <div>
                        <h4 className="text-3xl font-serif text-white mb-2">{footfalls}</h4>
                        <p className="text-[9px] text-gray-500 tracking-[0.2em] uppercase">Annual Footfalls</p>
                    </div>
                </div>
            </div>
        </section>
    );
}