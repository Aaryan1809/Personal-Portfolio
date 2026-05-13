"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/constants";

export default function Process() {
  return (
    <section className="py-32 bg-surface relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-semibold mb-4 block">Workflow</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl">My Process</h2>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 md:-translate-x-1/2 hidden md:block"></div>

          <div className="space-y-12 md:space-y-24">
            {PORTFOLIO_DATA.process.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row items-start md:items-center relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Step Number Circle */}
                  <div className="absolute left-0 md:left-1/2 w-12 h-12 bg-surface border border-gold text-gold rounded-full flex items-center justify-center font-serif text-xl md:-translate-x-1/2 z-10 shrink-0">
                    {step.step}
                  </div>

                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${isEven ? "md:pl-16" : "md:pr-16 text-left md:text-right"}`}>
                    <div className="bg-background p-8 border border-white/5 hover:border-gold/30 transition-colors duration-300">
                      <h3 className="font-serif text-2xl text-white mb-3">{step.title}</h3>
                      <p className="text-white/60 font-light leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
