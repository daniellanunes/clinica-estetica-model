"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen pt-24 pb-12 flex items-center bg-gradient-to-b from-brand-sand/50 to-brand-cream overflow-hidden">
      {/* Decorative subtle background circle */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] aspect-square rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] aspect-square rounded-full bg-brand-gold/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full relative z-10">
        {/* Left Side: Copywriting */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="space-y-4">
            <span className="text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase block">
              Bem-vindo à Experiência Sua
            </span>
            <h1 className="text-5xl md:text-7xl font-extralight tracking-tight text-brand-charcoal leading-[1.1]">
              Sua essência em sua <br />
              <span className="font-serif italic text-brand-gold text-glow-gold font-light">melhor versão</span>
            </h1>
          </div>

          <p className="text-base md:text-lg text-brand-charcoal-light max-w-xl leading-relaxed font-light">
            Harmonizamos tratamentos faciais e corporais sob medida, unindo a precisão científica à arte da estética para revelar o brilho natural da sua pele.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <a 
              href="#contato" 
              className="bg-brand-charcoal hover:bg-brand-gold text-brand-cream hover:text-brand-charcoal px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 text-center shadow-lg hover:shadow-brand-gold/15"
            >
              Agendar Avaliação
            </a>
            <a 
              href="#procedimentos" 
              className="border border-brand-gold/30 hover:border-brand-gold text-brand-charcoal hover:text-brand-gold-dark px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 text-center"
            >
              Conhecer Tratamentos
            </a>
          </div>

          {/* Quick stats / trust tags */}
          <div className="pt-8 border-t border-brand-gold/10 grid grid-cols-3 gap-4 max-w-lg">
            <div>
              <p className="text-2xl font-light font-serif text-brand-gold">100%</p>
              <p className="text-[10px] uppercase tracking-wider text-brand-charcoal-light/70">Personalizado</p>
            </div>
            <div>
              <p className="text-2xl font-light font-serif text-brand-gold">8+</p>
              <p className="text-[10px] uppercase tracking-wider text-brand-charcoal-light/70">Anos de Excelência</p>
            </div>
            <div>
              <p className="text-2xl font-light font-serif text-brand-gold">5.0★</p>
              <p className="text-[10px] uppercase tracking-wider text-brand-charcoal-light/70">Avaliação Google</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: High Fidelity Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
        >
          {/* Framed Image layout with floating element */}
          <div className="relative w-full max-w-[360px] md:max-w-[400px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl group border-4 border-white/60">
            <Image 
              src="/images/hero_aesthetic.png" 
              alt="Modelo Sua Estética" 
              fill
              priority
              sizes="(max-w-7xl) 100vw, 400px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Subtle inner overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/20 to-transparent pointer-events-none" />
          </div>

          {/* Decorative outline border frame behind image */}
          <div className="absolute -inset-4 border border-brand-gold/20 rounded-[2.5rem] pointer-events-none -z-10 translate-x-3 translate-y-3" />

          {/* Floating badge */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute bottom-6 -left-6 glass-card px-6 py-4 rounded-2xl flex items-center space-x-3 shadow-lg border border-white/40"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-brand-gold animate-pulse" />
            <div className="text-left">
              <p className="text-[10px] uppercase tracking-widest text-brand-charcoal-light font-semibold">Atendimento</p>
              <p className="text-xs font-serif italic text-brand-gold-dark font-medium">Exclusivo & Individual</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}