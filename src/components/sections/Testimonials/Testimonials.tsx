import { useCallback, useEffect, useState } from 'react';
import { cn } from '@/utils/cn';
import { Section, Container, SectionHeading, Icon } from '@/components/common';
import { Reveal } from '@/components/animations';
import { testimonials } from '@/data/testimonials';
import styles from './Testimonials.module.css';

const AUTOPLAY_MS = 7000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  const goTo = useCallback((next: number) => setIndex((next + total) % total), [total]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [total]);

  const active = testimonials[index];

  return (
    <Section id="depoimentos" variant="light" aria-labelledby="testimonials-title">
      <Container>
        <div className={styles.head}>
          <SectionHeading
            id="testimonials-title"
            eyebrow="Depoimentos"
            title="O que dizem os clientes"
            subtitle="A confiança de quem viveu a experiência de ter um lar mais organizado e leve."
          />
        </div>

        <Reveal scrub={false} y={36}>
          <div className={styles.slider}>
            <article className={styles.card} aria-live="polite">
              <span className={styles.quoteMark} aria-hidden="true">
                <Icon name="quote" size={40} />
              </span>

              <div key={active.id} className={styles.fade}>
                <div className={styles.stars} aria-label={`Avaliação ${active.rating} de 5`}>
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Icon key={i} name="star" size={18} />
                  ))}
                </div>

                <blockquote className={styles.quote}>“{active.quote}”</blockquote>

                <div className={styles.person}>
                  <img
                    src={active.avatar}
                    alt={active.name}
                    className={styles.avatar}
                    width={56}
                    height={56}
                    loading="lazy"
                  />
                  <span className={styles.personMeta}>
                    <span className={styles.name} style={{ display: 'block' }}>
                      {active.name}
                    </span>
                    <span className={styles.role}>{active.role}</span>
                  </span>
                </div>
              </div>
            </article>

            <div className={styles.controls}>
              <button type="button" className={styles.arrow} onClick={prev} aria-label="Depoimento anterior">
                <Icon name="arrow-right" size={20} style={{ transform: 'rotate(180deg)' }} />
              </button>

              <div className={styles.dots} role="tablist" aria-label="Selecionar depoimento">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Depoimento ${i + 1}`}
                    className={cn(styles.dot, i === index && styles.dotActive)}
                    onClick={() => goTo(i)}
                  />
                ))}
              </div>

              <button type="button" className={styles.arrow} onClick={next} aria-label="Próximo depoimento">
                <Icon name="arrow-right" size={20} />
              </button>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
