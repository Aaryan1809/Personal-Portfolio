"use client";

import { motion, Variants } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/constants";

export default function Services() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="services" className="py-32 bg-surface relative">
      {/* Top curved divider using SVG clip-path approximation or SVG curve */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 text-background">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-24">
          <path d="M1200 120L0 16.48 0 0 1200 0 1200 120z" className="fill-current"></path>
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 pt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-semibold mb-4 block">Expertise</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl">What I Do</h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto"
        >
          {PORTFOLIO_DATA.services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group bg-background p-10 md:p-12 border border-white/5 hover:border-gold/30 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Hover gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-8 w-16 h-16 rounded-full bg-surface border border-white/10 flex items-center justify-center text-gold group-hover:scale-110 group-hover:bg-gold/10 transition-all duration-500">
                  <service.icon size={28} strokeWidth={1.5} />
                </div>
                
                <h3 className="font-serif text-2xl mb-4 text-white group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-white/60 font-light leading-relaxed flex-grow">
                  {service.description}
                </p>
                
                <div className="mt-8 overflow-hidden">
                  <span className="inline-flex items-center text-sm font-medium tracking-wider uppercase text-gold/70 group-hover:text-gold transition-colors duration-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                    Let's discuss 
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom angled divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none text-background">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-24">
          <path d="M1200 120L0 16.48 0 0 1200 0 1200 120z" className="fill-current"></path>
        </svg>
      </div>
    </section>
  );
}
