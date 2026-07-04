"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 z-50 flex w-full items-center justify-between px-8 py-6 text-[#f4ede1] bg-[#0b1120]"
    >
      <Link href="/" className="flex flex-col">
        <span className="text-2xl font-bold tracking-[0.2em] font-serif">
          SMART SHOPPING
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] opacity-70">
          Retail • Franchise • Lifestyle
        </span>
      </Link>

      <nav className="flex items-center gap-8 text-[10px] uppercase tracking-[0.2em]">
        <Link href="/about" className="hover:opacity-60 transition-opacity">About</Link>
        <Link href="/brands" className="hover:opacity-60 transition-opacity">Brands</Link>
        <Link href="/verticals" className="hover:opacity-60 transition-opacity">Verticals</Link>
        <Link href="/stores" className="hover:opacity-60 transition-opacity">Stores</Link>
        <Link href="/partner" className="hover:opacity-60 transition-opacity">Partner</Link>
        <Link href="/careers" className="hover:opacity-60 transition-opacity">Careers</Link>
        <Link href="/news" className="hover:opacity-60 transition-opacity">News</Link>
        <Link href="/contact" className="hover:opacity-60 transition-opacity">Contact</Link>
      </nav>

      <Link 
        href="/partner" 
        className="border border-[#f4ede1]/30 px-6 py-3 text-[10px] uppercase tracking-[0.2em] hover:bg-[#f4ede1] hover:text-[#0b1120] transition-colors"
      >
        Partner With Us
      </Link>
    </motion.header>
  )
}