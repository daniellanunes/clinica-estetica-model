"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ShieldCheck, Sparkles, Award, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section id="clinica" className="py-24 bg-white relative overflow-hidden space-y-24">
      {/* Background decorations */}
      <div className="absolute left-[-10%] top-[10%] w-[35%] aspect-square rounded-full bg-brand-sand/30 blur-[80px] pointer-events-none" />
      <div className="absolute right-[-10%] bottom-[10%] w-[30%] aspect-square rounded-full bg-brand-gold/5 blur-[80px] pointer-events-none" />

      {/* BLOCK 1: Philosophy & Philosophy Cards (From User References) */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Conceptual Text */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="w-12 h-1 bg-brand-gold/40 rounded-full mb-2" />
            <h3 className="text-3xl md:text-4xl font-light font-serif text-brand-charcoal leading-tight">
              Acreditamos que cada <br />
              <span className="font-serif italic text-brand-gold font-normal">cliente é único.</span>
            </h3>
            <p className="text-base md:text-lg text-brand-charcoal-light font-light leading-relaxed">
              Por isso, oferecemos tratamentos personalizados que respeitam as características e particularidades da sua pele.
            </p>
            <div className="pt-2">
              <a 
                href="#procedimentos" 
                className="inline-flex items-center space-x-2 bg-brand-sand hover:bg-brand-gold/20 text-brand-charcoal px-6 py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300"
              >
                <span>Saiba mais</span>
                <ArrowRight size={14} className="text-brand-gold-dark" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Stacked Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Card 1 */}
            <div className="p-8 rounded-3xl bg-brand-cream/40 border border-brand-gold/10 hover:border-brand-gold/20 transition-all duration-300 shadow-sm relative group overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-gold/40 group-hover:bg-brand-gold transition-colors duration-300" />
              <p className="text-sm md:text-base text-brand-charcoal-light font-light leading-relaxed">
                Oferecemos uma ampla gama de tratamentos, desde hidratação e rejuvenescimento facial até depilação a laser e massagens terapêuticas.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-3xl bg-brand-cream/40 border border-brand-gold/10 hover:border-brand-gold/20 transition-all duration-300 shadow-sm relative group overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-gold/40 group-hover:bg-brand-gold transition-colors duration-300" />
              <p className="text-sm md:text-base text-brand-charcoal-light font-light leading-relaxed">
                Nosso objetivo é ajudá-lo a se sentir confiante e radiante em sua própria pele, proporcionando cuidados que respeitam e realçam sua beleza individual.
              </p>
            </div>
          </motion.div>

        </div>
      </div>

      {/* BLOCK 2: Physical Space & Professional Details (Original Redesign) */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 pt-12 border-t border-brand-sand/50">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Image with floating element */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative flex justify-center"
          >
            {/* Elegant double border frame */}
            <div className="relative w-full max-w-[480px] aspect-square rounded-3xl overflow-hidden shadow-xl border-4 border-brand-sand">
              <Image 
                src="/images/clinic_interior.png" 
                alt="Nosso Consultório" 
                fill
                sizes="(max-w-7xl) 100vw, 480px"
                className="object-cover"
              />
            </div>
            
            {/* Overlapping statistics card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute bottom-[-24px] right-[10%] sm:right-6 glass-card p-6 rounded-2xl border border-brand-gold/15 shadow-xl max-w-[200px]"
            >
              <Award className="text-brand-gold mb-2" size={28} />
              <h4 className="text-3xl font-light font-serif text-brand-charcoal">99%</h4>
              <p className="text-xs text-brand-charcoal-light font-light leading-relaxed">
                De satisfação dos pacientes com resultados naturais.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Copywriting */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-3">
              <span className="text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase block">
                O Espaço Aura
              </span>
              <h2 className="text-3xl md:text-4xl font-light tracking-tight text-brand-charcoal">
                A tecnologia a serviço do seu bem-estar
              </h2>
            </div>

            <div className="space-y-4 text-brand-charcoal-light font-light leading-relaxed text-sm md:text-base">
              <p>
                Equipado com aparelhos aprovados de última geração, nosso consultório foi inteiramente planejado para oferecer segurança absoluta em todos os protocolos corporais e faciais.
              </p>
              <p>
                Trabalhamos de forma transparente, explicando minuciosamente o papel de cada tecnologia e os prazos reais de recuperação e resposta fisiológica do seu corpo.
              </p>
            </div>

            {/* Feature list */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-brand-sand">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-brand-sand flex items-center justify-center shrink-0">
                  <ShieldCheck size={18} className="text-brand-gold-dark" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-brand-charcoal">Clínica Certificada</h4>
                  <p className="text-xs text-brand-charcoal-light/70 font-light">Segurança e esterilização rígidas</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-brand-sand flex items-center justify-center shrink-0">
                  <Sparkles size={18} className="text-brand-gold-dark" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-brand-charcoal">Tecnologia Médica</h4>
                  <p className="text-xs text-brand-charcoal-light/70 font-light">Especialistas e equipamentos de ponta</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}