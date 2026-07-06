"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? "py-3 bg-[#FAF6F0]/80 backdrop-blur-lg border-b border-brand-gold/10 shadow-sm" 
        : "py-6 bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#inicio" className="flex items-center space-x-2 group">
          <span className="text-2xl font-light tracking-[0.25em] text-brand-charcoal transition-colors duration-300 group-hover:text-brand-gold">
            SUA
          </span>
          <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase pl-1 border-l border-brand-gold/30">
            Estética
          </span>
        </a>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-widest text-brand-charcoal-light">
          {[
            { name: "Início", href: "#inicio" },
            { name: "A Clínica", href: "#clinica" },
            { name: "Procedimentos", href: "#procedimentos" },
            { name: "Depoimentos", href: "#depoimentos" },
          ].map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="relative py-2 hover:text-brand-gold transition-colors duration-300 group uppercase text-xs"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          
          <a 
            href="#contato" 
            className="bg-brand-charcoal hover:bg-brand-gold text-brand-cream hover:text-brand-charcoal px-6 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-brand-gold/10"
          >
            Agendar
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-brand-charcoal hover:text-brand-gold transition-colors duration-300" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#FAF6F0] border-b border-brand-gold/15 px-6 py-6 flex flex-col space-y-4 shadow-lg overflow-hidden"
          >
            {[
              { name: "Início", href: "#inicio" },
              { name: "A Clínica", href: "#clinica" },
              { name: "Procedimentos", href: "#procedimentos" },
              { name: "Depoimentos", href: "#depoimentos" },
              { name: "Contato", href: "#contato" },
            ].map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)} 
                className="text-brand-charcoal hover:text-brand-gold font-medium uppercase text-xs tracking-wider transition-colors py-2 border-b border-brand-gold/5"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}