"use client";

import { motion } from "framer-motion";

export function DualHeroImageScroller() {
  // Use your actual project images here. I recommend using the same 4 images
  // and just repeating them differently for each row to keep it clean.
  const images = [
    "/images/fashionco-thumb.jpg",
    "/images/fintech-thumb.jpg",
    "/images/startup-thumb.jpg",
    "/images/saas-thumb.jpg",
  ];

  // We define the base visual styling for an individual picture card here
  // to avoid repeating it for both rows.
  const Card = ({ src }: { src: string }) => (
    <div className="flex-shrink-0 w-64 md:w-80 aspect-video rounded-2xl overflow-hidden shadow-lg border border-gray-100">
      <img 
        src={src} 
        alt="Techwood Project" 
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
      />
    </div>
  );

  return (
    // This main container stacks the two rows vertically
    <div className="w-full flex flex-col gap-6 py-8 relative">
      
      {/* ROW 1: Moves LEFT (animate x: 0 to -50%) */}
      <div className="overflow-hidden w-full flex items-center">
        <motion.div 
          className="flex gap-6 px-6 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }} // Slightly slower for depth
        >
          {/* We repeat the image array to create a seamless infinite loop */}
          {[...images, ...images, ...images].map((src, i) => (
            <Card key={`row1-${i}`} src={src} />
          ))}
        </motion.div>
      </div>

      {/* ROW 2: Moves RIGHT (animate x: -50% to 0%) */}
      <div className="overflow-hidden w-full flex items-center">
        <motion.div 
          className="flex gap-6 px-6 items-center"
          // Crucial part: It starts at -50% (scrolled halfway to the left) and moves back to 0%
          initial={{ x: "-50%" }}
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }} // Slightly faster for visual pop
        >
          {[...images, ...images, ...images].map((src, i) => (
            <Card key={`row2-${i}`} src={src} />
          ))}
        </motion.div>
      </div>

      {/* Subtle "fade" masks on the left and right edges for a premium finish (optional) */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent pointer-events-none z-10"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent pointer-events-none z-10"></div>
    </div>
  );
}