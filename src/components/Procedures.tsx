"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Sparkles, Heart } from "lucide-react";

const facialProcedures = [
  "Toxina Botulínica",
  "Peelings",
  "Ultrassom Microfocado",
  "Fios de PDO",
  "Bioestimuladores de Colágeno",
  "Hidratação Injetável",
  "Microagulhamento"
];

const bodyProcedures = [
  "Drenagem Linfática",
  "Massagem Modeladora",
  "Depilação a Laser",
  "Criolipólise",
  "Ultrassom Microfocado",
  "Bioestimuladores de Colágeno",
  "Esvaziadores (Emptiers)"
];

export default function Procedures() {
  return (
    <section id="procedimentos" className="py-24 bg-gradient-to-b from-brand-cream to-brand-sand/30 relative overflow-hidden space-y-28">
      {/* Decorative details */}
      <div className="absolute right-[-10%] top-[15%] w-[40%] aspect-square rounded-full bg-brand-gold/5 blur-[100px] pointer-events-none" />
      <div className="absolute left-[-10%] bottom-[15%] w-[40%] aspect-square rounded-full bg-brand-gold/5 blur-[100px] pointer-events-none" />

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-6 text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase block">
          Catálogo de Procedimentos
        </span>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-charcoal">
          Tratamentos de Alta Performance
        </h2>
        <p className="text-sm md:text-base text-brand-charcoal-light font-light max-w-2xl mx-auto leading-relaxed">
          Técnicas modernas e personalizadas para destacar a harmonia do seu rosto e a beleza do seu corpo.
        </p>
      </div>

      {/* SECTION 1: FACIAL PROCEDURES */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image (Faciais) */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 order-1 flex justify-center"
          >
            <div className="relative w-full max-w-[380px] aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/60 group">
              <Image 
                src="/images/facial_treatment.png" 
                alt="Tratamentos Faciais Aura" 
                fill
                sizes="(max-w-7xl) 100vw, 380px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Right Column: Title and Capsule List (Faciais) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 order-2 space-y-8"
          >
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-brand-gold">
                <Sparkles size={18} />
                <span className="text-xs font-semibold tracking-wider uppercase">Facial</span>
              </div>
              <h3 className="text-3xl font-light text-brand-charcoal tracking-tight">
                Conheça nossos tratamentos Faciais
              </h3>
            </div>

            {/* List of capsule items */}
            <div className="grid sm:grid-cols-2 gap-3.5">
              {facialProcedures.map((proc, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ x: 6 }}
                  className="bg-white/80 border border-brand-gold/10 hover:border-brand-gold/30 hover:bg-white px-6 py-4 rounded-2xl flex items-center justify-between shadow-sm transition-all duration-300 group"
                >
                  <span className="text-sm font-medium text-brand-charcoal-light group-hover:text-brand-charcoal transition-colors">
                    {proc}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-gold/40 group-hover:bg-brand-gold transition-colors" />
                </motion.div>
              ))}
            </div>

            <div className="pt-4">
              <a 
                href="#contato" 
                className="bg-brand-charcoal hover:bg-brand-gold text-brand-cream hover:text-brand-charcoal px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 inline-block shadow-lg hover:shadow-brand-gold/10"
              >
                Quero agendar uma Consulta
              </a>
            </div>
          </motion.div>

        </div>
      </div>

      {/* SECTION 2: BODY PROCEDURES */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Title, Intro and Capsule List (Corporais) */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 order-2 lg:order-1 space-y-8"
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-brand-gold">
                <Heart size={18} />
                <span className="text-xs font-semibold tracking-wider uppercase">Corporal</span>
              </div>
              <h3 className="text-3xl font-light text-brand-charcoal tracking-tight">
                Conheça nossos tratamentos Corporais
              </h3>
              <p className="text-sm text-brand-charcoal-light/90 font-light leading-relaxed max-w-xl">
                A estética corporal é dedicada ao cuidado e modelagem do corpo, ajudando a melhorar a aparência física, reduzir medidas e elevar consideravelmente a autoestima. Nosso objetivo é proporcionar um bem-estar físico e emocional integral.
              </p>
            </div>

            {/* List of capsule items */}
            <div className="grid sm:grid-cols-2 gap-3.5">
              {bodyProcedures.map((proc, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ x: 6 }}
                  className="bg-white/80 border border-brand-gold/10 hover:border-brand-gold/30 hover:bg-white px-6 py-4 rounded-2xl flex items-center justify-between shadow-sm transition-all duration-300 group"
                >
                  <span className="text-sm font-medium text-brand-charcoal-light group-hover:text-brand-charcoal transition-colors">
                    {proc}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-gold/40 group-hover:bg-brand-gold transition-colors" />
                </motion.div>
              ))}
            </div>

            <div className="pt-4">
              <a 
                href="#contato" 
                className="bg-brand-charcoal hover:bg-brand-gold text-brand-cream hover:text-brand-charcoal px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 inline-block shadow-lg hover:shadow-brand-gold/10"
              >
                Quero agendar uma Consulta
              </a>
            </div>
          </motion.div>

          {/* Right Column: Image (Corporais) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-[380px] aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/60 group">
              <Image 
                src="/images/body_treatment.png" 
                alt="Tratamentos Corporais Aura" 
                fill
                sizes="(max-w-7xl) 100vw, 380px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>

        </div>
      </div>
      
    </section>
  );
}