// "use client";

// import { motion } from "framer-motion";

// export function LogoMarquee() {
//   const logos = ["Acme Corp", "NovaTech", "Bluewave", "Orbit Labs", "Nexify"];

//   return (
//     <div className="overflow-hidden whitespace-nowrap bg-white py-10 border-y border-gray-100">
//       <motion.div
//         className="inline-block"
//         animate={{ x: ["0%", "-50%"] }}
//         transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//       >
//         {[...logos, ...logos].map((logo, i) => (
//           <span key={i} className="mx-12 text-2xl font-bold text-gray-400 grayscale">
//             {logo}
//           </span>
//         ))}
//       </motion.div>
//     </div>
//   );
// }
"use client";

import { motion } from "framer-motion";

export function LogoMarquee() {
  // Add your actual image file names here
  // Make sure these match the files you put in your public folder!
  const logos = [
    { name: "Acme Corp", src: "/images/acme-logo.png" },
    { name: "NovaTech", src: "/images/novatech-logo.png" },
    { name: "Bluewave", src: "/images/bluewave-logo.png" },
    { name: "Orbit Labs", src: "/images/orbit-logo.png" },
    { name: "Nexify", src: "/images/nexify-logo.png" }
  ];
  
  return (
    <div className="overflow-hidden whitespace-nowrap bg-zinc-950 py-10 border-y border-zinc-800 flex items-center">
      <motion.div 
        className="flex gap-24 px-12 items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {/* We double the array to create the seamless infinite loop */}
        {[...logos, ...logos].map((logo, i) => (
          <div key={i} className="flex-shrink-0">
            <img 
              src={logo.src} 
              alt={logo.name}
              // The classes below make them gray by default, but full color on hover (just like Superside)
              className="h-10 w-auto object-contain grayscale opacity-50 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}