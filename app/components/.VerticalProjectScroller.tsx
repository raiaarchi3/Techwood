"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

export function VerticalProjectScroller() {
  const projects = [
    {
      title: "E-commerce Redesign",
      category: "WEB DESIGN",
      thumbnail: "/images/fashionco-thumb.jpg",
      videoSrc: "/videos/fashionco-loop.mp4"
    },
    {
      title: "Fintech App",
      category: "MOBILE",
      thumbnail: "/images/fintech-thumb.jpg",
      videoSrc: "/videos/fintech-loop.mp4"
    },
    {
      title: "StartupX Branding",
      category: "BRANDING",
      thumbnail: "/images/startup-thumb.jpg",
      videoSrc: "/videos/startup-loop.mp4"
    },
    {
      title: "B2B SaaS",
      category: "DEVELOPMENT",
      thumbnail: "/images/saas-thumb.jpg",
      videoSrc: "/videos/saas-loop.mp4"
    }
  ];

  return (
    // We restrict the height of the container (h-[800px]) and hide the overflow
    // so the items slide up and down inside this specific "window"
    <div className="w-full h-[800px] overflow-hidden relative flex gap-8 justify-center px-4 md:px-8">
      
      {/* COLUMN 1: Scrolls UP */}
      <motion.div 
        // flex-col stacks them vertically
        className="flex flex-col gap-8 w-full md:w-1/2"
        animate={{ y: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {/* Tripled array for the infinite loop */}
        {[...projects, ...projects, ...projects].map((proj, i) => (
          <div key={`col1-${i}`} className="w-full flex-none">
            <ProjectCard title={proj.title} category={proj.category} thumbnail={proj.thumbnail} videoSrc={proj.videoSrc} />
          </div>
        ))}
      </motion.div>

      {/* COLUMN 2: Scrolls DOWN (Hidden on mobile to save space, visible on larger screens) */}
      <motion.div 
        className="hidden md:flex flex-col gap-8 w-1/2"
        animate={{ y: ["-50%", "0%"] }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }} // Slightly slower speed
      >
        {[...projects, ...projects, ...projects].reverse().map((proj, i) => (
          <div key={`col2-${i}`} className="w-full flex-none">
            <ProjectCard title={proj.title} category={proj.category} thumbnail={proj.thumbnail} videoSrc={proj.videoSrc} />
          </div>
        ))}
      </motion.div>

      {/* Premium Touch: Gradient masks at the top and bottom to fade the cards out smoothly */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent pointer-events-none z-10"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-10"></div>
      
    </div>
  );
}