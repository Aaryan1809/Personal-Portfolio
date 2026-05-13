"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { PORTFOLIO_DATA } from "@/data/constants";

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Headline animation with GSAP
    if (headlineRef.current) {
      const chars = headlineRef.current.innerText.split("");
      headlineRef.current.innerText = "";
      chars.forEach((char) => {
        const span = document.createElement("span");
        span.innerText = char === " " ? "\u00A0" : char;
        span.style.opacity = "0";
        span.style.display = "inline-block";
        headlineRef.current?.appendChild(span);
      });

      gsap.to(headlineRef.current.children, {
        opacity: 1,
        y: 0,
        rotateY: 0,
        stagger: 0.03,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.5,
        startAt: { opacity: 0, y: 50, rotateY: 90 },
      });
    }

    // Marquee animation with GSAP
    if (marqueeRef.current) {
      const marqueeWidth = marqueeRef.current.scrollWidth / 2;
      gsap.to(marqueeRef.current, {
        x: -marqueeWidth,
        ease: "none",
        duration: 20,
        repeat: -1,
      });
    }
  }, []);

  const marqueeText = "Video Editing · Brand Identity · Motion Graphics · Color Grading · Social Media Content · ";

  return (
    <section className="relative h-screen w-full flex flex-col justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/80 z-10" />
        <img
          src="https://images.unsplash.com/photo-1535016120720-40c746a6580c?auto=format&fit=crop&q=80&w=2000"
          alt="Cinematic background"
          className="w-full h-full object-cover opacity-50 scale-105 transform-gpu animate-slow-pan"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20 flex flex-col items-start justify-center h-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6 uppercase tracking-[0.3em] text-gold text-sm md:text-base font-medium"
        >
          {PORTFOLIO_DATA.role}
        </motion.div>

        <h1
          ref={headlineRef}
          className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight mb-8 max-w-5xl"
          style={{ perspective: "1000px" }}
        >
          {PORTFOLIO_DATA.tagline}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-white/70 text-lg md:text-xl max-w-2xl mb-12 font-light leading-relaxed"
        >
          {PORTFOLIO_DATA.sub_headline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <a
            href="#work"
            className="px-8 py-4 bg-gold text-background hover:bg-white transition-colors duration-300 font-medium uppercase tracking-wider text-sm flex items-center justify-center"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border border-white/20 text-white hover:bg-white/10 transition-colors duration-300 font-medium uppercase tracking-wider text-sm flex items-center justify-center"
          >
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* Marquee Ticker */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden py-4 border-t border-white/5 bg-background/50 backdrop-blur-sm z-20">
        <div ref={marqueeRef} className="whitespace-nowrap flex text-sm uppercase tracking-widest text-white/50">
          <span className="pr-4">{marqueeText}</span>
          <span className="pr-4">{marqueeText}</span>
          <span className="pr-4">{marqueeText}</span>
          <span className="pr-4">{marqueeText}</span>
        </div>
      </div>
    </section>
  );
}
