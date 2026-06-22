import { Section, Container, SectionHeading, Icon } from '@/components/common';
import { Reveal } from '@/components/animations';
import { benefits } from '@/data/benefits';
import styles from './Benefits.module.css';

export function Benefits() {
  return (
    <Section id="beneficios" variant="dark" aria-labelledby="benefits-title">
      <Container>
        <div className={styles.head}>
          <SectionHeading
            id="benefits-title"
            eyebrow="Por que organizar"
            title="Os benefícios de uma casa organizada"
            subtitle="Organização vai muito além da estética: é mais tempo, mais leveza e mais bem-estar para você e a sua família."
            variant="dark"
          />
        </div>

        <div className={styles.grid}>
          {benefits.map((benefit, index) => (
            <Reveal
              key={benefit.id}
              className={styles.card}
              scrub={false}
              y={36}
              delay={(index % 3) * 0.08}
            >
              <span className={styles.icon}>
                <Icon name={benefit.icon} size={28} />
              </span>
              <h3 className={styles.title}>{benefit.title}</h3>
              <p className={styles.description}>{benefit.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
