import { PORTFOLIO_DATA } from "@/data/constants";

export default function Footer() {
  return (
    <footer className="bg-background py-12 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#" className="font-serif text-2xl font-bold tracking-tight">
          {PORTFOLIO_DATA.name.split(" ")[0]}
          <span className="text-gold">.</span>
        </a>
        
        <p className="text-white/40 text-sm tracking-wider font-light">
          &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.name} · All Rights Reserved
        </p>
        
        <div className="flex items-center gap-6 text-sm uppercase tracking-widest text-white/50">
          <a href="#" className="hover:text-gold transition-colors">Behance</a>
          <a href="#" className="hover:text-gold transition-colors">Instagram</a>
          <a href="#" className="hover:text-gold transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
