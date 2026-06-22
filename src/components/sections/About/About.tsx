import { Section, Container, Button, Icon, LazyImage } from '@/components/common';
import { Reveal, Parallax } from '@/components/animations';
import { siteConfig } from '@/data/site';
import { whatsappLink } from '@/services/whatsapp';
import portrait from '@/assets/images/luciana-escada.jpg';
import styles from './About.module.css';

const credentials = [
  { icon: 'home', label: 'Especialista em Organização Residencial' },
  { icon: 'ruler', label: 'Designer de Interiores & Marcenaria' },
  { icon: 'graduation', label: 'Treinamentos, e-books e workshops' },
] as const;

export function About() {
  const experienceYears = new Date().getFullYear() - siteConfig.foundedYear;

  return (
    <Section id="sobre" variant="light" aria-labelledby="about-title">
      <Container className={styles.grid}>
        <div className={styles.figure}>
          <Parallax amount={28}>
            <div className={styles.imageFrame}>
              <LazyImage
                src={portrait}
                alt={`${siteConfig.name}, ${siteConfig.role}`}
                ratio="4 / 5"
                sizes="(max-width: 900px) 90vw, 45vw"
              />
            </div>
          </Parallax>
          <span className={styles.accent} aria-hidden="true" />
          <div className={styles.experience}>
            <div className={styles.experienceValue}>+{experienceYears}</div>
            <div className={styles.experienceLabel}>anos de experiência</div>
          </div>
        </div>

        <div className={styles.content}>
          <Reveal scrub={false} y={20}>
            <span className="u-eyebrow">Quem é Luciana Reis</span>
          </Reveal>

          <Reveal scrub={false} y={28}>
            <h2 id="about-title" className={styles.lead}>
              Transformo lares em espaços práticos, bonitos e acolhedores.
            </h2>
          </Reveal>

          <Reveal scrub={false} y={24} delay={0.05}>
            <p className={styles.text}>
              Olá! Sou Luciana Reis, Personal Organizer e Designer de Interiores, especialista em
              Organização Residencial. Trago mais leveza para a sua rotina ao criar ambientes onde
              cada coisa tem o seu lugar.
            </p>
          </Reveal>

          <Reveal scrub={false} y={24} delay={0.1}>
            <p className={styles.text}>
              Desde {siteConfig.foundedYear}, já são mais de {siteConfig.homesOrganized} lares
              organizados, além de projetos de marcenaria, treinamentos domésticos, e-books e
              workshops — sempre com um olhar atento ao que realmente importa para você.
            </p>
          </Reveal>

          <ul className={styles.credentials}>
            {credentials.map((item, index) => (
              <Reveal as="li" key={item.label} scrub={false} y={18} delay={0.05 * index}>
                <span className={styles.credential}>
                  <span className={styles.credentialIcon}>
                    <Icon name={item.icon} size={20} />
                  </span>
                  {item.label}
                </span>
              </Reveal>
            ))}
          </ul>

          <Reveal scrub={false} y={20}>
            <Button
              as="a"
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              variant="solid"
              icon={<Icon name="arrow-right" size={18} />}
            >
              Vamos conversar
            </Button>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
