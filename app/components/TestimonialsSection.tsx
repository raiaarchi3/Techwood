"use client";

export function TestimonialsSection() {
  const testimonials = [
    { name: "Nick Taylor", role: "Quantum Flow", text: "Look no further, they're AMAZING. Techwood is a game changer. A+++" },
    { name: "Marc Vitulli", role: "S&S Activewear", text: "Thanks to Techwood, we've really elevated ourselves. They move the needle." },
    { name: "Anna Pickard", role: "Boomi", text: "Absolutely love this! Best creative I've seen in my career!" },
    { name: "Connor Hadley", role: "Pernod Ricard", text: "Truly thought partners on our work, rather than just executional." },
    { name: "Jason Henrickson", role: "Amazon", text: "At minimum, we saved 345 hours of work time. Techwood is high quality." },
  ];

  // We triple the items to ensure the marquee is long enough to loop seamlessly
  const loopedContent = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section id="reviews" className="py-24 bg-zinc-950 overflow-hidden relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-8 mb-16">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-4">REVIEWS</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white">Creative wins, told by customers</h2>
      </div>

      <div className="relative overflow-hidden group">
        {/* 1. Removed all JS Refs
           2. Added 'animate-marquee-slow' from globals.css
           3. Added 'pause-on-hover' so users can stop it to read
        */}
        <div className="flex gap-6 animate-marquee-slow pause-on-hover w-max px-8">
          {loopedContent.map((testimonial, i) => (
            <div
              key={i}
              className="w-[320px] md:w-[450px] flex-none bg-[#111111] border border-white/5 rounded-2xl p-8 hover:border-emerald-500/30 transition-colors flex flex-col justify-between"
            >
              <p className="text-zinc-300 text-lg leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 font-bold">
                  {testimonial.name[0]}
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">{testimonial.name}</h4>
                  <p className="text-emerald-500 text-xs font-medium">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Edge Fades for that premium look */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-zinc-950 to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
}