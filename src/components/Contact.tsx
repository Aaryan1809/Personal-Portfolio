"use client";

import { motion } from "framer-motion";
import { Mail, Globe, MessageCircle, PlaySquare, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-surface relative overflow-hidden">
      {/* Top angled divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 text-background">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-24">
          <path d="M1200 120L0 16.48 0 0 1200 0 1200 120z" className="fill-current"></path>
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 pt-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 max-w-6xl mx-auto">
          
          {/* Left Column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12 flex flex-col justify-center"
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-semibold mb-6 block">Get In Touch</span>
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-8 leading-[1.1]">
              Let's Create<br /> Something<br /> Great Together.
            </h2>
            
            <p className="text-white/60 font-light leading-relaxed mb-12 max-w-md">
              Whether you have a project in mind, need a brand overhaul, or just want to chat about the latest in design and film, I'd love to hear from you.
            </p>

            <div className="space-y-6 mb-12">
              <a href="mailto:hello@devsurtani.com" className="group flex items-center gap-4 text-xl font-light hover:text-gold transition-colors">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold transition-colors">
                  <Mail size={20} />
                </div>
                hello@devsurtani.com
              </a>
            </div>

            <div className="flex items-center gap-4">
              {[
                { icon: Globe, href: "#" },
                { icon: MessageCircle, href: "#" },
                { icon: PlaySquare, href: "#" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <form className="bg-background p-8 md:p-12 border border-white/5 space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-white/50 block">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-transparent border-b border-white/20 focus:border-gold py-2 text-white outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-white/50 block">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-transparent border-b border-white/20 focus:border-gold py-2 text-white outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="project" className="text-xs uppercase tracking-widest text-white/50 block">Project Type</label>
                <select
                  id="project"
                  defaultValue=""
                  className="w-full bg-transparent border-b border-white/20 focus:border-gold py-3 text-white outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="" disabled className="text-black">Select a project type</option>
                  <option value="video" className="text-black">Video Editing</option>
                  <option value="branding" className="text-black">Brand Identity</option>
                  <option value="motion" className="text-black">Motion Graphics</option>
                  <option value="other" className="text-black">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-white/50 block">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 focus:border-gold py-2 text-white outline-none transition-colors resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="group flex items-center justify-between w-full py-4 px-6 bg-gold text-background font-medium tracking-widest uppercase text-sm hover:bg-white transition-colors duration-300"
              >
                <span>Send Message</span>
                <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
