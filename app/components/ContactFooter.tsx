"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export function ContactFooter() {
  // Humaan's exact list of rotating adjectives
  const adjectives = [
    "epic.", "fun.", "delightful.", "beautiful.", 
    "original.", "extraordinary.", "engaging.", "wonderful."
  ];
  
  const [index, setIndex] = useState(0);

  // This loops through the words every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % adjectives.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-zinc-950 text-white pt-32 pb-8 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-8">
        
        {/* 1. THE HUMAAN ROLLING HEADLINE */}
        <div className="mb-24 text-5xl md:text-7xl font-bold tracking-tight">
          <h2 className="mb-2">Let's make something</h2>
          {/* The container for the animated word */}
          <div className="h-[1.2em] relative overflow-hidden text-emerald-500">
            {/* Added initial={false} so it never gets stuck invisible on back-button! */}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={index}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.5, ease: "anticipate" }}
                className="absolute"
              >
                {adjectives[index]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 2. THE MULTI-COLUMN INFO GRID (Exact Humaan Structure) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-32">
          
          {/* Left Column (Main Contact) */}
          <div className="md:col-span-6 flex flex-col items-start">
            <h3 className="text-2xl font-bold mb-2">Get in touch</h3>
            <p className="text-zinc-400 mb-8 font-medium">We work globally</p>
            
            <button className="px-8 py-3 border border-zinc-700 rounded-full hover:border-emerald-500 hover:text-emerald-500 transition-colors font-bold text-sm mb-8">
              Submit a brief
            </button>
            
            <a href="mailto:hello@techwood.com" className="text-2xl font-bold hover:text-emerald-500 transition-colors">
              hello@techwood.com
            </a>
          </div>

          {/* Middle Column (Location 1) */}
          <div className="md:col-span-3">
            <h3 className="text-xl font-bold mb-2">USA</h3>
            <p className="text-zinc-400 mb-4 font-medium">New York, NY</p>
            <a href="mailto:ny@techwood.com" className="text-white hover:text-emerald-500 transition-colors font-medium">
              ny@techwood.com
            </a>
          </div>

          {/* Right Column (Location 2) */}
          <div className="md:col-span-3">
            <h3 className="text-xl font-bold mb-2">UK</h3>
            <p className="text-zinc-400 mb-4 font-medium">London</p>
            <a href="mailto:uk@techwood.com" className="text-white hover:text-emerald-500 transition-colors font-medium">
              uk@techwood.com
            </a>
          </div>

        </div>

        {/* 3. BOTTOM LEGAL & SOCIALS BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm font-medium text-zinc-400">
          
          <div className="flex items-center gap-6 mb-4 md:mb-0">
            <p>© 2026 Techwood</p>
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
          </div>
          
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-white transition-colors">Twitter X</Link>
            <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
            <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
          </div>

        </div>

      </div>
    </footer>
  );
}