import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Agendas } from "@/components/Agendas";
import { Leadership } from "@/components/Leadership";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col w-full selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      
      <main className="flex-grow w-full flex flex-col">
        <Hero />
        <About />
        <Agendas />
        <Leadership />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
