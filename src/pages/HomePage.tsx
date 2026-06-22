import {
  Hero,
  About,
  Services,
  Benefits,
  Process,
  Gallery,
  Testimonials,
  Faq,
  Cta,
  Contact,
} from '@/components/sections';
import { SectionDivider, CurvedLoop } from '@/components/common';

export function HomePage() {
  return (
    <main id="conteudo">
      <Hero />
      {/* Hero (escuro) → Sobre (claro) — dentes na cor real do hero */}
      <SectionDivider topColor="var(--color-charcoal-deep)" bottomColor="var(--color-bg)" />
      <About />
      <CurvedLoop
        marqueeText="Organização ✦ Design de Interiores ✦ Harmonia ✦ Bem-Estar ✦ Beleza ✦ Consultoria ✦"
        speed={1.4}
        curveAmount={300}
        direction="left"
        interactive
      />
      <Services />
      <Benefits />
      {/* Benefícios (escuro) → Processo (claro) */}
      <SectionDivider bottomColor="var(--color-bg)" />
      <Process />
      <Gallery />
      <Testimonials />
      <Faq />
      <Cta />
      {/* CTA (escuro) → Contato (areia) */}
      <SectionDivider bottomColor="var(--color-bg-alt)" />
      <Contact />
    </main>
  );
}
