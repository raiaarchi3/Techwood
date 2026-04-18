"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface ProjectProps {
  title: string;
  category: string;
  thumbnail: string;
  videoSrc?: string;
}

export default function ProjectCard({ title, category, thumbnail, videoSrc }: ProjectProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      // We use h-full so the card stretches to match the height of the card next to it
      className="flex flex-col h-full bg-[#111111] rounded-xl overflow-hidden cursor-pointer border border-white/5 relative group"
      whileHover={{ y: -5 }} 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. THE PICTURE AREA */}
      {/* Replaced 'aspect-[4/3]' with 'h-full min-h-[300px]' so it adapts to its new mixed shapes */}
      <div className="relative w-full h-full min-h-[300px] bg-zinc-900 overflow-hidden flex-grow">
        
        <img 
          src={thumbnail} 
          alt={title} 
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-0' : 'opacity-100'}`} 
        />
        
        {isHovered && videoSrc && (
          <video 
            src={videoSrc} 
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
      </div>
      
      {/* 2. THE TEXT AREA */}
      <div className="p-6 bg-[#111111] relative z-10">
        <p className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-emerald-500 mb-2">
          {category}
        </p>
        <h3 className="text-xl md:text-2xl font-bold text-white">
          {title}
        </h3>
      </div>
    </motion.div>
  );
}