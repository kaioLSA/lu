import { useRef } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';
import { Section, Container, SectionHeading } from '@/components/common';
import { Reveal } from '@/components/animations';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { processSteps } from '@/data/process';
import styles from './Process.module.css';

export function Process() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const isDesktop = useMediaQuery('(min-width: 920px)');

  useGSAP(
    () => {
      if (!progressRef.current) return;

      gsap.fromTo(
        progressRef.current,
        { scaleX: isDesktop ? 0 : 1, scaleY: isDesktop ? 1 : 0 },
        {
          scaleX: 1,
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true,
          },
        },
      );
    },
    { dependencies: [isDesktop], scope: timelineRef },
  );

  return (
    <Section id="processo" variant="light" aria-labelledby="process-title">
      <Container>
        <div className={styles.head}>
          <SectionHeading
            id="process-title"
            eyebrow="Como funciona"
            title="Um processo simples e cuidadoso"
            subtitle="Do primeiro contato à autonomia, cada etapa é conduzida com método, sensibilidade e atenção aos detalhes."
          />
        </div>

        <div className={styles.timeline} ref={timelineRef}>
          <span className={styles.track} aria-hidden="true" />
          <span ref={progressRef} className={styles.progress} aria-hidden="true" />

          {processSteps.map((step, index) => (
            <Reveal
              as="article"
              key={step.id}
              className={styles.step}
              scrub={false}
              y={32}
              delay={index * 0.08}
            >
              <div className={styles.marker}>{step.step}</div>
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
