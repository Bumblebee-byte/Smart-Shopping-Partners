"use client";

import React, { useState } from 'react';

export default function TimelineInteractive({ milestones }: { milestones: any[] }) {
    // Default to the very last milestone in the array (e.g., 2026)
    const [activeIndex, setActiveIndex] = useState(milestones.length - 1);

    if (!milestones || milestones.length === 0) return null;

    const activeMilestone = milestones[activeIndex];

    return (
        <section className="w-full py-32 px-8 max-w-7xl mx-auto border-t border-gray-800">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

                {/* --- LEFT COLUMN: The Hoverable Timeline --- */}
                <div className="md:col-span-4 flex flex-col space-y-6">
                    {milestones.map((item, index) => {
                        const isActive = index === activeIndex;
                        return (
                            <div
                                key={index}
                                className="flex items-center space-x-4 cursor-pointer group py-2"
                                onMouseEnter={() => setActiveIndex(index)} // Trigger on hover!
                            >
                                {/* The animated line indicator */}
                                <div className={`h-[1px] transition-all duration-300 ${
                                    isActive ? 'w-10 bg-white' : 'w-6 bg-gray-700 group-hover:bg-gray-500 group-hover:w-8'
                                }`}></div>

                                {/* The Year text */}
                                <span className={`text-xs tracking-[0.2em] transition-colors duration-300 ${
                                    isActive ? 'text-white font-bold' : 'text-gray-500 group-hover:text-gray-300'
                                }`}>
                  {item.year}
                </span>
                            </div>
                        );
                    })}
                </div>

                {/* --- RIGHT COLUMN: The Dynamic Statement --- */}
                <div className="md:col-span-8 min-h-[150px]">
                    <p className="text-[10px] text-gray-500 tracking-[0.2em] mb-8 transition-opacity duration-300">
                        {activeMilestone.year}
                    </p>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-300 leading-relaxed max-w-3xl animate-fade-in-up">
                        {activeMilestone.achievement}
                    </h2>
                </div>

            </div>
        </section>
    );
}