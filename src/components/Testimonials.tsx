"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Mariana S.",
    role: "Paciente de Harmonização Facial",
    text: "O atendimento da clínica Sua é impecável. Fiz o procedimento de harmonização facial e todo mundo elogia o resultado, mas de forma muito natural, sem parecer artificial. Fiquei extremamente feliz com a dedicação e o cuidado da equipe.",
    initials: "MS"
  },
  {
    name: "Camilla R.",
    role: "Paciente de Bioestimuladores",
    text: "Profissionais de altíssimo nível. Explicaram minuciosamente cada etapa do tratamento, avaliando as necessidades reais da minha pele. O ambiente transmite muita paz e segurança. Resultados visíveis na primeira semana!",
    initials: "CR"
  }
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase block">
            Relatos de Autoestima
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-charcoal">
            O que dizem nossas pacientes
          </h2>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-10 rounded-3xl bg-[#FAF6F0] border border-brand-gold/10 relative flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
            >
              {/* Decorative Quote Icon */}
              <Quote className="absolute top-8 right-8 text-brand-gold/15" size={40} />

              <div className="space-y-6">
                {/* Five Gold Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />
                  ))}
                </div>

                <p className="text-brand-charcoal-light italic font-light leading-relaxed text-sm md:text-base relative z-10">
                  "{review.text}"
                </p>
              </div>

              {/* Patient Info */}
              <div className="flex items-center space-x-4 pt-8 mt-8 border-t border-brand-gold/10">
                <div className="w-10 h-10 rounded-full bg-brand-gold text-white font-medium text-xs flex items-center justify-center tracking-wider shrink-0">
                  {review.initials}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-brand-charcoal tracking-wide">
                    {review.name}
                  </h4>
                  <p className="text-[10px] text-brand-gold-dark font-medium uppercase tracking-widest">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}