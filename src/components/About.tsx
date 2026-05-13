"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/constants";

export default function About() {
  return (
    <section id="about" className="py-32 relative bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full lg:w-5/12 relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:ml-0 group">
              <div className="absolute inset-0 border border-gold/30 translate-x-4 translate-y-4 transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"></div>
              <div className="relative w-full h-full overflow-hidden">
                <div className="absolute inset-0 bg-gold/10 mix-blend-overlay z-10 pointer-events-none"></div>
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
                  alt={PORTFOLIO_DATA.name}
                  className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column - Text & Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="mb-4 inline-block">
              <span className="text-gold text-sm tracking-[0.3em] uppercase font-semibold">About Me</span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
              A Creative Mind Obsessed With Visual Storytelling
            </h2>

            <div className="space-y-6 text-white/70 text-lg font-light leading-relaxed mb-12">
              {PORTFOLIO_DATA.about.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-8 mb-12 py-8 border-y border-white/10">
              {PORTFOLIO_DATA.stats.map((stat, index) => (
                <div key={index} className="flex flex-col">
                  <span className="text-3xl md:text-4xl font-serif text-gold mb-1">{stat.value}</span>
                  <span className="text-xs uppercase tracking-widest text-white/50">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Skills Pills */}
            <div>
              <h3 className="text-sm tracking-widest uppercase mb-6 text-white/80">Core Arsenal</h3>
              <div className="flex flex-wrap gap-3">
                {PORTFOLIO_DATA.skills.map((skill, index) => (
                  <motion.span
                    key={index}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(201, 168, 76, 0.1)", borderColor: "rgba(201, 168, 76, 0.5)" }}
                    className="px-4 py-2 border border-white/10 rounded-full text-sm text-white/70 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
