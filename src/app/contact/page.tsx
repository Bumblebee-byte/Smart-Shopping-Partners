"use client";

import React, { useState } from 'react';

export default function ContactPage() {
    // This state controls which form is currently visible
    const [activeTab, setActiveTab] = useState<'general' | 'partner'>('general');

    return (
        <main className="min-h-screen bg-[#0b1120] pt-32 pb-24 px-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">

                {/* --- LEFT SIDE: THE DYNAMIC FORM --- */}
                <div className="lg:col-span-7">
                    <h1 className="text-4xl md:text-5xl font-serif text-white mb-8">Let's Connect</h1>

                    {/* Tab Navigation */}
                    <div className="flex space-x-8 mb-12 border-b border-gray-800">
                        <button
                            onClick={() => setActiveTab('general')}
                            className={`pb-4 text-xs tracking-[0.2em] uppercase transition-colors relative ${
                                activeTab === 'general' ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                            }`}
                        >
                            Sub-Franchise Form
                            {activeTab === 'general' && (
                                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white"></div>
                            )}
                        </button>
                        <button
                            onClick={() => setActiveTab('partner')}
                            className={`pb-4 text-xs tracking-[0.2em] uppercase transition-colors relative ${
                                activeTab === 'partner' ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                            }`}
                        >
                            Brand Partnership
                            {activeTab === 'partner' && (
                                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white"></div>
                            )}
                        </button>
                    </div>

                    {/* Dynamic Form Content */}
                    <div className="min-h-[500px]">
                        {activeTab === 'general' ? (
                            // --- GENERAL ENQUIRY FORM ---
                            <form className="space-y-6 animate-fade-in">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Full Name</label>
                                        <input type="text" className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="Your name" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Email Address</label>
                                        <input type="email" className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="you@company.com" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Intrested Brands</label>
                                    <input type="text" className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="e.g. Press, Careers, General Support" />
                                </div>
                                <div>
                                    <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Message</label>
                                    <textarea rows={5} className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="How can we help?"></textarea>
                                </div>
                                <button type="button" className="inline-flex items-center justify-center bg-white text-black px-8 py-4 text-xs tracking-[0.2em] font-bold uppercase hover:bg-gray-200 transition-colors mt-4">
                                    Send Message
                                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </button>
                            </form>
                        ) : (
                            // --- BRAND PARTNERSHIP FORM ---
                            <form className="space-y-6 animate-fade-in">
                                <p className="text-sm text-gray-400 mb-8">Submit your brand details below and our partnership team will be in touch within 48 hours.</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Brand Name</label>
                                        <input type="text" className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="Your brand name" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Country of Origin</label>
                                        <input type="text" className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="Origin country" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Contact Name</label>
                                        <input type="text" className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="Your full name" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Email</label>
                                        <input type="email" className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="you@brand.com" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Phone</label>
                                        <input type="text" className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="+1 (555) 000-0000" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Annual Revenue (USD)</label>
                                        <input type="text" className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="Approximate range" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Category</label>
                                    <input type="text" className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="e.g. Apparel, Footwear, Accessories" />
                                </div>
                                <div>
                                    <label className="block text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-2">Message</label>
                                    <textarea rows={4} className="w-full bg-transparent border border-gray-800 text-white p-4 focus:outline-none focus:border-gray-500 transition-colors" placeholder="Tell us about your brand, your India goals, and how you see us partnering..."></textarea>
                                </div>
                                <button type="button" className="inline-flex items-center justify-center bg-white text-black px-8 py-4 text-xs tracking-[0.2em] font-bold uppercase hover:bg-gray-200 transition-colors mt-4">
                                    Submit Enquiry
                                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                {/* --- RIGHT SIDE: OFFICE LOCATIONS --- */}
                <div className="lg:col-span-5 lg:pl-12 mt-16 lg:mt-0">
                    <h2 className="text-3xl font-serif text-white mb-10">Our Offices</h2>
                    <div className="space-y-6">

                        {/* Mumbai HQ */}
                        <div className="border border-gray-800 p-8 bg-[#060a13] hover:border-gray-600 transition-colors">
                            <h3 className="text-xs text-gray-500 tracking-[0.2em] uppercase mb-4">Mumbai HQ</h3>
                            <p className="text-gray-300 mb-6 text-sm leading-relaxed">One BKC, Bandra Kurla Complex<br/>Mumbai, Maharashtra 400051</p>
                            <div className="space-y-3 text-sm text-gray-400">
                                <p className="flex items-center">
                  <span className="text-[#ff4081] mr-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </span>
                                    +91 22 6619 8000
                                </p>
                                <p className="flex items-center">
                  <span className="text-gray-500 mr-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </span>
                                    info@elante.in
                                </p>
                            </div>
                        </div>

                        {/* Delhi */}
                        <div className="border border-gray-800 p-8 bg-[#060a13] hover:border-gray-600 transition-colors">
                            <h3 className="text-xs text-gray-500 tracking-[0.2em] uppercase mb-4">Delhi</h3>
                            <p className="text-gray-300 mb-6 text-sm leading-relaxed">DLF Cyber City, Tower B<br/>Gurugram, Haryana 122002</p>
                            <div className="space-y-3 text-sm text-gray-400">
                                <p className="flex items-center">
                  <span className="text-[#ff4081] mr-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </span>
                                    +91 11 4044 7000
                                </p>
                                <p className="flex items-center">
                  <span className="text-gray-500 mr-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </span>
                                    delhi@elante.in
                                </p>
                            </div>
                        </div>

                        {/* Bangalore */}
                        <div className="border border-gray-800 p-8 bg-[#060a13] hover:border-gray-600 transition-colors">
                            <h3 className="text-xs text-gray-500 tracking-[0.2em] uppercase mb-4">Bangalore</h3>
                            <p className="text-gray-300 mb-6 text-sm leading-relaxed">RMZ Infinity, Old Madras Road<br/>Bangalore, Karnataka 560016</p>
                            <div className="space-y-3 text-sm text-gray-400">
                                <p className="flex items-center">
                  <span className="text-[#ff4081] mr-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </span>
                                    +91 80 4912 3000
                                </p>
                                <p className="flex items-center">
                  <span className="text-gray-500 mr-3">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </span>
                                    blr@elante.in
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
}