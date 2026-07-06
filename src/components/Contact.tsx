"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [procedure, setProcedure] = useState("Selecione uma opção");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Formatar texto para o WhatsApp
    const formattedText = `Olá Aura Estética! Gostaria de solicitar um agendamento de avaliação:

*Nome Completo:* ${name}
*Procedimento de Interesse:* ${procedure}
*Mensagem:* ${message || "Não informada"}`;

    const encodedText = encodeURIComponent(formattedText);
    const whatsappUrl = `https://wa.me/5571900000000?text=${encodedText}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contato" className="py-24 bg-gradient-to-b from-brand-sand/30 to-brand-sand/80 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-3">
              <span className="text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase block">
                Agendamento
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-charcoal">
                Comece sua jornada de cuidados
              </h2>
              <p className="text-sm md:text-base text-brand-charcoal-light font-light leading-relaxed">
                Preencha o formulário ou fale conosco diretamente via canais digitais. Estamos prontos para planejar sua melhor versão.
              </p>
            </div>

            <div className="space-y-6 pt-6">
              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                  <Phone size={18} className="text-brand-gold-dark" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal">Fale Conosco / WhatsApp</h4>
                  <p className="text-sm text-brand-charcoal-light font-light mt-0.5">+55 (71) 90000-0000</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                  <MapPin size={18} className="text-brand-gold-dark" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal">Nosso Endereço</h4>
                  <p className="text-sm text-brand-charcoal-light font-light mt-0.5">Av. Paulista, 1000 - Edifício Aura, 12º Andar<br />Bela Vista, São Paulo - SP</p>
                </div>
              </div>

              {/* Clock */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                  <Clock size={18} className="text-brand-gold-dark" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal">Horário de Atendimento</h4>
                  <p className="text-sm text-brand-charcoal-light font-light mt-0.5">Segunda a Sexta: 09h às 20h<br />Sábados: 09h às 15h</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                  <Mail size={18} className="text-brand-gold-dark" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal">E-mail Corporativo</h4>
                  <p className="text-sm text-brand-charcoal-light font-light mt-0.5">contato@auraestetica.com.br</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Booking Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 w-full"
          >
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-brand-gold/10 space-y-8 relative overflow-hidden">
              <div className="space-y-2">
                <h3 className="text-2xl font-light text-brand-charcoal">Agende sua Avaliação</h3>
                <p className="text-xs text-brand-charcoal-light/80 font-light">Informe seus dados abaixo e entraremos em contato rapidamente.</p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-[10px] font-semibold tracking-widest text-brand-charcoal-light uppercase mb-2">Nome Completo</label>
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-brand-cream/40 border border-brand-gold/20 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-brand-gold focus:bg-white transition-all duration-300 font-light text-brand-charcoal" 
                    placeholder="Ex: Ana Silva" 
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold tracking-widest text-brand-charcoal-light uppercase mb-2">Procedimento de Interesse</label>
                  <select 
                    value={procedure}
                    onChange={(e) => setProcedure(e.target.value)}
                    className="w-full bg-brand-cream/40 border border-brand-gold/20 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-brand-gold focus:bg-white transition-all duration-300 font-light text-brand-charcoal-light appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23A78B60' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`, backgroundPosition: 'right 1.25rem center', backgroundSize: '1.2rem', backgroundRepeat: 'no-repeat' }}
                  >
                    <option disabled value="Selecione uma opção">Selecione uma opção</option>
                    <option>Harmonização Facial</option>
                    <option>Bioestimuladores de Colágeno</option>
                    <option>Toxina Botulínica (Botox)</option>
                    <option>Peeling Químico</option>
                    <option>Preenchimento Labial</option>
                    <option>Lipo de Papada Mecânica</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold tracking-widest text-brand-charcoal-light uppercase mb-2">Mensagem Adicional (Opcional)</label>
                  <textarea 
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-brand-cream/40 border border-brand-gold/20 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-brand-gold focus:bg-white transition-all duration-300 font-light text-brand-charcoal" 
                    placeholder="Conte-nos brevemente o que deseja alcançar..." 
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-brand-charcoal hover:bg-brand-gold text-brand-cream hover:text-brand-charcoal py-4 rounded-2xl text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-brand-gold/10"
                >
                  Enviar Solicitação
                </button>
              </form>
            </div>
          </motion.div>

        </div>
        
      </div>
    </section>
  );
}