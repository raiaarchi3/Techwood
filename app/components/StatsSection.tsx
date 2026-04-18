"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";

// --- 1. The Animated Counter Engine ---
function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  // Remove 'once: true' so it re-triggers if they scroll away and back
  const isInView = useInView(ref, { margin: "-50px" });
  const motionValue = useMotionValue(0);
  const roundedValue = useTransform(motionValue, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      // Reset to 0 before animating up to ensure it actually "counts"
      motionValue.set(0); 
      animate(motionValue, value, {
        duration: 2.5,
        ease: "easeOut",
      });
    }
  }, [isInView, value, motionValue]);

  return (
    <span ref={ref} className="flex items-baseline">
      <motion.span>{roundedValue}</motion.span>
      <span className="text-emerald-500 ml-1">{suffix}</span>
    </span>
  );
}
 
// --- 2. The Main Combined Section ---
export function StatsSection() {
  const services = [
    {
      title: "Web Design & Development",
      description: "Pixel-perfect websites and web apps built for performance and conversion.",
      icon: (
        <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      )
    },
    {
      title: "Mobile App Design",
      description: "Native iOS & Android UI/UX from wireframe to production-ready screens.",
      icon: (
        <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Brand Identity",
      description: "Logos, color systems, typography, and full brand guidelines that stand out.",
      icon: (
        <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      )
    },
    {
      title: "Presentation Design",
      description: "Investor decks, pitch presentations and reports that tell your story clearly.",
      icon: (
        <svg className="w-6 h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
        </svg>
      )
    },
    {
      title: "Motion & Video",
      description: "Explainer videos, product animations and social-ready motion content.",
      icon: (
        <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Full-Stack Development",
      description: "End-to-end product development — from backend APIs to polished frontends.",
      icon: (
        <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    }
  ];

  const stats = [
    { value: 120, suffix: "+", label: "Projects delivered" },
    { value: 98, suffix: "%", label: "Client satisfaction rate" },
    { value: 5, suffix: "yrs", label: "Industry experience" },
    { value: 3, suffix: "x", label: "Faster than typical agencies" },
  ];

  return (
    <section className="py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-8">
        
        {/* --- HEADER --- */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-4">
            WHAT WE DO
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            20+ services, <span className="text-emerald-500">one team</span>
          </h2>
          <p className="text-lg text-zinc-400">
            From first concept to final delivery, Techwood handles every step so you don't have to manage multiple vendors.
          </p>
        </div>

        {/* --- SERVICES GRID --- */}
        {/* Added mb-24 to push the stats block safely down */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="bg-[#111111] border border-white/5 rounded-2xl p-8 hover:bg-[#151515] hover:border-emerald-500/50 transition-all duration-300 cursor-pointer group"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">{service.description}</p>
            </div>
          ))}
        </div>

        {/* --- SUBTLE DIVIDER LINE --- */}
        <div className="w-full h-px bg-white/5 mb-16 rounded-full"></div>

        {/* --- ANIMATED STATS ROW --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i} 
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-start"
            >
              <h3 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-zinc-400 font-medium text-sm md:text-base leading-snug max-w-[150px]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
   

  );
}