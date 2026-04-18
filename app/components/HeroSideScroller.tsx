"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function HeroSideScroller() {
  const projects = [
    { src: "/images/fashionco-thumb.jpg", slug: "ecommerce-redesign" },
    { src: "/images/fintech-thumb.jpg", slug: "fintech-app" },
    { src: "/images/startup-thumb.jpg", slug: "startupx-branding" },
    { src: "/images/saas-thumb.jpg", slug: "b2b-saas" },
  ];

  // We use 4 sets of items to ensure the loop is perfectly seamless at any screen height
  const infiniteItems = [...projects, ...projects, ...projects, ...projects];

  return (
    <div className="w-full h-[500px] md:h-[600px] overflow-hidden relative flex gap-4 md:gap-6 justify-center">
      
      {/* COLUMN 1: UP */}
      <div className="flex flex-col gap-4 md:gap-6 w-1/2 animate-scroll-up pause-on-hover">
        {infiniteItems.map((proj, i) => (
          <Link href={`/projects/${proj.slug}`} key={`up-${i}`} draggable={false}>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="w-full aspect-[4/3] flex-none rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-[#111111]"
            >
              <img 
                src={proj.src} 
                className="w-full h-full object-cover pointer-events-none" 
                alt="Techwood Project" 
              />
            </motion.div>
          </Link>
        ))}
      </div>

      {/* COLUMN 2: DOWN */}
      <div className="flex flex-col gap-4 md:gap-6 w-1/2 animate-scroll-down pause-on-hover">
        {[...infiniteItems].reverse().map((proj, i) => (
          <Link href={`/projects/${proj.slug}`} key={`down-${i}`} draggable={false}>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="w-full aspect-[4/3] flex-none rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-[#111111]"
            >
              <img 
                src={proj.src} 
                className="w-full h-full object-cover pointer-events-none" 
                alt="Techwood Project" 
              />
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Edge Fades */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-zinc-950 to-transparent pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none z-10" />
    </div>
  );
}