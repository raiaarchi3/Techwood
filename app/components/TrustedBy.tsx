"use client";

export function TrustedBy() {
  const clients = [
    "Acme Corp",
    "NovaTech",
    "Bluewave",
    "Orbit Labs",
    "Nexify",
    "Zephyr",
    "Pinnacle"
  ];

  return (
    <section className="py-8 border-t border-b border-white/5 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center gap-6 md:gap-12">
        
        {/* 1. THE STATIC LABEL */}
        <div className="flex-none z-10 bg-[#0a0a0a] md:pr-4">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-500 whitespace-nowrap">
            Trusted By
          </p>
        </div>

        {/* 2. THE MOVING LOGOS */}
        <div className="relative w-full flex items-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          
          {/* REMOVED the hover pause class! It will now scroll forever. */}
          <div className="flex flex-nowrap gap-16 md:gap-24 w-max pr-16 md:pr-24 animate-marquee">
            
            {[...clients, ...clients, ...clients].map((client, i) => (
              <span
                key={i}
                className="text-xl md:text-2xl font-bold text-zinc-600 hover:text-white transition-colors cursor-pointer font-serif italic whitespace-nowrap"
              >
                {client}
              </span>
            ))}
            
          </div>
        </div>

      </div>
    </section>
  );
}