import Hero from "@/components/Hero";
import About from "@/components/About";
import Procedures from "@/components/Procedures";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <Procedures />
      <Testimonials />
      <Contact />
      <footer className="bg-[#1e1b18] text-[#d4af37] py-6 text-center text-sm border-t border-[#332c26]">
        <p>&copy; 2026 Clínica Estética. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}