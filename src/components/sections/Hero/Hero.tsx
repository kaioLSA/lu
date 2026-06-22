import { useRef } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';
import { Container, Button, Icon, LazyImage } from '@/components/common';
import { siteConfig, stats } from '@/data/site';
import { whatsappLink } from '@/services/whatsapp';
import portrait from '@/assets/images/luciana-retrato.jpg';
import styles from './Hero.module.css';

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const imageWrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Entrada do conteúdo no carregamento (transform + opacity), ágil e fluida
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.7 } });
      tl.from(`.${styles.figure}`, { autoAlpha: 0, scale: 0.96, duration: 1 }, 0.1)
        .from(`.${styles.eyebrow}`, { y: 20, autoAlpha: 0 }, 0.1)
        .from(`.${styles.title} > *`, { yPercent: 100, autoAlpha: 0, stagger: 0.08 }, 0.22)
        .from(`.${styles.subtitle}`, { y: 20, autoAlpha: 0 }, '-=0.35')
        .from(`.${styles.actions} > *`, { y: 18, autoAlpha: 0, stagger: 0.1 }, '-=0.4')
        .from(`.${styles.stat}`, { y: 18, autoAlpha: 0, stagger: 0.08 }, '-=0.4')
        .from(`.${styles.badge}`, { y: 24, autoAlpha: 0 }, '-=0.45');

      // Parallax discreto na imagem (scrub ligado ao scroll)
      if (imageWrap.current) {
        gsap.to(imageWrap.current, {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: root },
  );

  return (
    <section id="inicio" className={styles.hero} ref={root}>
      <Container size="wide" className={styles.grid}>
        <div className={styles.content}>
          <span className={`u-eyebrow ${styles.eyebrow}`}>Organização residencial de alto padrão</span>

          <h1 className={styles.title}>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <span style={{ display: 'block' }}>Sua casa</span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <span style={{ display: 'block' }}>
                organizada com <em>leveza</em>
              </span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <span style={{ display: 'block' }}>e propósito</span>
            </span>
          </h1>

          <p className={styles.subtitle}>
            Otimização de espaços, tempo e rotinas. Projetos de organização residencial e pós-mudança,
            marcenaria inteligente e treinamentos domésticos.
          </p>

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
              Quero uma casa organizada
            </Button>
            <Button as="a" href="#servicos" variant="outline" size="lg" onDark>
              Conheça os serviços
            </Button>
          </div>

          <dl className={styles.stats}>
            {stats.map((stat) => (
              <div className={styles.stat} key={stat.label}>
                <dt className={styles.statValue}>{stat.value}</dt>
                <dd className={styles.statLabel}>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.figure}>
          <div ref={imageWrap} className={styles.portrait}>
            <LazyImage
              src={portrait}
              alt={`${siteConfig.name}, ${siteConfig.role}`}
              ratio="4 / 5"
              priority
              sizes="(max-width: 991px) 150px, 45vw"
            />
          </div>
          <span className={styles.ring} aria-hidden="true" />
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>
              <Icon name="home" size={22} />
            </span>
            <span>
              <span className={styles.badgeValue}>+{siteConfig.homesOrganized}</span>
              <span className={styles.badgeLabel} style={{ display: 'block' }}>
                lares transformados
              </span>
            </span>
          </div>
        </div>
      </Container>

      <a href="#sobre" className={styles.scrollCue} aria-label="Rolar para saber mais">
        <span className={styles.scrollDot} aria-hidden="true" />
      </a>
    </section>
  );
}
