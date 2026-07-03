"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Small delay to ensure smooth transition
        const timer = setTimeout(() => setLoading(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1120]"
                    exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col items-center"
                    >
                        {/* Your Logo or Brand Initials */}
                        <h1 className="text-white text-3xl tracking-[0.4em] uppercase font-serif">
                            Smart Shopping
                        </h1>

                        {/* Sophisticated Loading Line */}
                        <motion.div
                            className="h-[1px] bg-white mt-8"
                            initial={{ width: 0 }}
                            animate={{ width: 100 }}
                            transition={{ duration: 1, ease: "easeInOut" }}
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}