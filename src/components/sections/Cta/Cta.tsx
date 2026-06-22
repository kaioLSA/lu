import { useRef } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';
import { Container, Button, Icon } from '@/components/common';
import { Reveal, AnimatedText } from '@/components/animations';
import { whatsappLink } from '@/services/whatsapp';
import styles from './Cta.module.css';

export function Cta() {
  const root = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!glowRef.current) return;
      gsap.to(glowRef.current, {
        yPercent: 30,
        xPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section className={styles.cta} ref={root} aria-labelledby="cta-title">
      <span ref={glowRef} className={styles.glow} aria-hidden="true" />
      <Container className={styles.inner}>
        <Reveal scrub={false} y={20}>
          <span className="u-eyebrow">Dê o primeiro passo</span>
        </Reveal>

        <AnimatedText
          as="h2"
          id="cta-title"
          className={styles.title}
          text="Pronta para transformar a sua casa?"
        />

        <Reveal scrub={false} y={24} delay={0.1}>
          <p className={styles.text}>
            Vamos criar juntas um ambiente onde você se sinta bem e tenha mais tempo para o que
            realmente importa. O seu lar mais leve começa com uma conversa.
          </p>
        </Reveal>

        <Reveal scrub={false} y={20} delay={0.15}>
          <div className={styles.actions}>
            <Button
              as="a"
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              variant="gold"
              size="lg"
              icon={<Icon name="whatsapp" size={20} />}
            >
              Falar no WhatsApp
            </Button>
            <Button as="a" href="#contato" variant="outline" size="lg" onDark>
              Outras formas de contato
            </Button>
          </div>
        </Reveal>

        <Reveal scrub={false} y={16} delay={0.2}>
          <span className={styles.note}>
            <Icon name="clock" size={16} /> Resposta rápida, atendimento humano e personalizado.
          </span>
        </Reveal>
      </Container>
    </section>
  );
}
