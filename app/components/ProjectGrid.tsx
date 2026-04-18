"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import Link from "next/dist/client/link";

export function ProjectGrid() {
  const [showAll, setShowAll] = useState(false);

  const allProjects = [
    { title: "E-commerce Redesign", category: "WEB DESIGN", thumbnail: "/images/fashionco-thumb.jpg", videoSrc: "/videos/fashionco-loop.mp4" },
    { title: "Fintech App", category: "MOBILE", thumbnail: "/images/fintech-thumb.jpg", videoSrc: "/videos/fintech-loop.mp4" },
    { title: "StartupX", category: "BRANDING", thumbnail: "/images/startup-thumb.jpg", videoSrc: "/videos/startup-loop.mp4" },
    { title: "B2B SaaS", category: "DEVELOPMENT", thumbnail: "/images/saas-thumb.jpg", videoSrc: "/videos/saas-loop.mp4" },
    // --- The projects below are HIDDEN until the button is clicked ---
    { title: "HealthTech Portal", category: "UI/UX", thumbnail: "/images/health-thumb.jpg" },
    { title: "Product Launch Video", category: "MOTION", thumbnail: "/images/motion-thumb.jpg" },
    { title: "AI Dashboard", category: "DEVELOPMENT", thumbnail: "/images/ai-thumb.jpg" },
    { title: "SaaS Marketing Site", category: "WEB DESIGN", thumbnail: "/images/marketing-thumb.jpg" }
  ];

  const visibleProjects = showAll ? allProjects : allProjects.slice(0, 4);

  return (
    <div className="flex flex-col">
      
      {/* HEADER ROW: Just the Title and Subtitle now */}
      <div className="mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Projects we're proud of</h2>
        <p className="text-zinc-400">Click any card to upload your project screenshots or visuals.</p>
           {!showAll && (
        <div className="mt-8 flex justify-start">
  <Link 
  href="/projects" 
  className="px-6 py-3 border border-zinc-700 rounded-full hover:border-emerald-500 hover:text-emerald-500 transition-all font-bold text-sm"
>
  View all projects
</Link>
        </div>
      )}
      </div>
   

      {/* THE SMART GRID */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleProjects.map((proj, i) => {
          const isWide = i % 4 === 0 || i % 4 === 3;

          return (
            <motion.div
              key={proj.title}
              animate={{ opacity: [0, 1], y: [20, 0] }}
              transition={{ duration: 0.4 }}
              className={isWide ? "md:col-span-2" : "md:col-span-1"}
            >
              <ProjectCard 
                title={proj.title} 
                category={proj.category} 
                thumbnail={proj.thumbnail} 
                videoSrc={proj.videoSrc} 
              />
            </motion.div>
          );
        })}
      </motion.div>

   
    </div>
  );
}