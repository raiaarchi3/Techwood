"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

// Components
import { HeroSideScroller } from "./components/HeroSideScroller";
import { ProjectGrid } from "./components/ProjectGrid";
import { StatsSection } from "./components/StatsSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ContactFooter } from "./components/ContactFooter";
import { TrustedBy } from "./components/TrustedBy";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Our Work");
  const pathname = usePathname();

  // --- THE "FORCE REFRESH" HEARTBEAT ---
  useEffect(() => {
    // 1. Handle browser back/forward buttons
    const handleWakeUp = (event: PageTransitionEvent) => {
      if (event.persisted) window.location.reload();
    };
    window.addEventListener("pageshow", handleWakeUp);

    // 2. Handle internal Next.js navigation (the "Link" click fix)
    // We check if we've been to a subpage and returned
    const hasNavigatedAway = sessionStorage.getItem("navigated_away");
    if (pathname === "/" && hasNavigatedAway === "true") {
      sessionStorage.setItem("navigated_away", "false");
      window.location.reload();
    }

    if (pathname !== "/") {
      sessionStorage.setItem("navigated_away", "true");
    }

    return () => window.removeEventListener("pageshow", handleWakeUp);
  }, [pathname]);

  const navLinks = [
    { name: "Our Work", href: "#our-work" },
    { name: "Services", href: "#services" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact Us", href: "#contact" }, 
  ];

  // --- NAVBAR SCROLL STATE ---
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- INTERSECTION OBSERVER (Underline follow) ---
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const link = navLinks.find((l) => l.href === `#${entry.target.id}`);
            if (link) setActiveSection(link.name);
          }
        });
      },
      { threshold: 0.3 } 
    );

    navLinks.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500 selection:text-zinc-950">
      
      {/* 1. NAVBAR */}
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled 
            ? "bg-zinc-950/80 backdrop-blur-md border-white/10 py-4" 
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          
          <Link href="/" className="text-2xl font-bold tracking-tight z-10">
            <span className="text-white">tech</span>
            <span className="text-emerald-500">wood</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setActiveSection(link.name)}
                className="relative text-sm font-medium text-zinc-300 hover:text-white transition-colors py-2 px-1"
              >
                {link.name}
                {activeSection === link.name && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-emerald-500"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 z-10">
            <button className="hidden md:block px-6 py-2.5 border border-zinc-700 hover:border-emerald-500 hover:text-emerald-500 text-white rounded-full transition-all duration-300 font-bold text-sm">
              Get a quote
            </button>
          </div>
        </div>
      </header>

      {/* 2. HERO */}
      <section id="hero" className="pt-32 pb-10 px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Your projects, built right the <span className="text-emerald-500">first time</span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-lg mb-8">
              Techwood is a creative & technical freelance studio helping teams scale their vision and deliver impact.
            </p>
            <button className="px-8 py-4 bg-emerald-500 text-zinc-950 font-bold rounded-full hover:bg-emerald-400 transition-colors shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              Book an Intro Call
            </button>
          </div>
          <div className="relative w-full">
            <HeroSideScroller />
          </div>
        </div>
      </section>

      <TrustedBy />

      {/* 3. OUR WORK */}
      <section id="our-work" className="py-20 bg-[#0a0a0a] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-8">
          <ProjectGrid />
        </div>
      </section>

      {/* 4. SERVICES */}
      <section id="services" className="scroll-mt-24">
        <StatsSection key={pathname} />
      </section>

      {/* 5. REVIEWS */}
      <section id="reviews" className="scroll-mt-24">
        <TestimonialsSection />
      </section>

      {/* 6. CONTACT */}
      <section id="contact" className="scroll-mt-24">
        <ContactFooter />
      </section>
      
    </main>
  );
}