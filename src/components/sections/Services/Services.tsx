import { Section, Container, SectionHeading, Icon, LazyImage } from '@/components/common';
import { Reveal } from '@/components/animations';
import { services } from '@/data/services';
import { buildWhatsAppLink } from '@/services/whatsapp';
import styles from './Services.module.css';

export function Services() {
  return (
    <Section id="servicos" variant="alt" aria-labelledby="services-title">
      <Container>
        <div className={styles.head}>
          <SectionHeading
            id="services-title"
            eyebrow="Serviços"
            title="Soluções pensadas para a sua rotina"
            subtitle="Cada serviço é personalizado para transformar o seu lar em um espaço funcional, bonito e duradouro."
          />
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <Reveal as="article" key={service.id} className={styles.card} scrub={false} y={40} delay={index * 0.08}>
              <div className={styles.media}>
                <LazyImage
                  src={service.image}
                  alt={service.imageAlt}
                  ratio="16 / 11"
                  sizes="(max-width: 720px) 90vw, (max-width: 1040px) 45vw, 30vw"
                />
                <span className={styles.index} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className={styles.body}>
                <h3 className={styles.title}>{service.title}</h3>
                <p className={styles.description}>{service.shortDescription}</p>

                <ul className={styles.features}>
                  {service.features.map((feature) => (
                    <li key={feature} className={styles.feature}>
                      <span className={styles.featureIcon}>
                        <Icon name="check" size={18} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={buildWhatsAppLink(
                    `Olá, Luciana! Tenho interesse no serviço de ${service.title}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.cardCta}
                >
                  Solicitar orçamento
                  <Icon name="arrow-right" size={16} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
