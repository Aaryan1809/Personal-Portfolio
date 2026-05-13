"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/constants";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(PORTFOLIO_DATA.projects.map((p) => p.category)))];

  const filteredProjects = filter === "All" 
    ? PORTFOLIO_DATA.projects 
    : PORTFOLIO_DATA.projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="py-32 bg-background min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-semibold mb-4 block">Selected Work</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight">
              Featured Projects
            </h2>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-2 md:gap-4"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-sm tracking-wider uppercase transition-all duration-300 border-b-2 ${
                  filter === cat 
                    ? "border-gold text-gold" 
                    : "border-transparent text-white/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Masonry/Bento Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[400px]">
          <AnimatePresence>
            {filteredProjects.map((project, index) => {
              // Create an asymmetric look by making some items span 2 rows or columns
              const isLarge = index === 0 || index === 5;
              const isWide = index === 3;

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  key={project.id}
                  className={`group relative overflow-hidden bg-surface border border-white/5 ${
                    isLarge ? "md:row-span-2 md:col-span-2" : ""
                  } ${isWide ? "md:col-span-2" : ""}`}
                >
                  <div className="absolute inset-0 bg-gold/10 mix-blend-overlay z-10 pointer-events-none"></div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter brightness-75 group-hover:brightness-100"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 z-20">
                    <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-gold text-xs font-semibold tracking-widest uppercase mb-2 block">
                        {project.category}
                      </span>
                      <h3 className="font-serif text-2xl md:text-3xl text-white mb-4">
                        {project.title}
                      </h3>
                      <button className="flex items-center gap-2 text-sm tracking-wider uppercase border-b border-gold pb-1 text-white hover:text-gold transition-colors">
                        View Project <ArrowUpRight size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
