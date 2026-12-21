import { Hero } from "@/components/sections/Hero";
import { VideoPresentacion } from "@/components/sections/VideoPresentacion";
import { Problema } from "@/components/sections/Problema";
import { Enfoque } from "@/components/sections/Enfoque";
import { Testimonios } from "@/components/sections/Testimonios";
import { Diagnostico } from "@/components/sections/Diagnostico";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { casosPrincipales, casosFinales } from "@/data/testimonios";
import { PruebasChat } from "@/components/sections/PruebasChat";

const casos = [...casosFinales, ...casosPrincipales];

export default function Home() {
  return (
    <main>
      <Hero />
      <VideoPresentacion />
      <Problema />
      <Enfoque />
      <Testimonios titulo="Nuestros casos de éxito" items={casos} />
      <PruebasChat />
      <Diagnostico />
      <Faq />
      <Footer />
    </main>
  );
}