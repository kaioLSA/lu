import { useState } from 'react';
import { cn } from '@/utils/cn';
import { Section, Container, Button, Icon } from '@/components/common';
import { Reveal, AnimatedText } from '@/components/animations';
import { faqItems } from '@/data/faq';
import { whatsappLink } from '@/services/whatsapp';
import styles from './Faq.module.css';

export function Faq() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const toggle = (id: string) => setOpenId((current) => (current === id ? null : id));

  return (
    <Section id="faq" variant="light" aria-labelledby="faq-title">
      <Container>
        <div className={styles.layout}>
          <aside className={styles.aside}>
            <Reveal scrub={false} y={20}>
              <span className="u-eyebrow">Dúvidas frequentes</span>
            </Reveal>
            <AnimatedText as="h2" id="faq-title" text="Tudo o que você precisa saber" />
            <Reveal scrub={false} y={24} delay={0.1}>
              <p className={styles.asideText}>
                Não encontrou a sua resposta? Será um prazer conversar com você e esclarecer tudo
                pelo WhatsApp.
              </p>
            </Reveal>
            <Reveal scrub={false} y={20} delay={0.15}>
              <Button
                as="a"
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                icon={<Icon name="whatsapp" size={18} />}
              >
                Tirar uma dúvida
              </Button>
            </Reveal>
          </aside>

          <div className={styles.list}>
            {faqItems.map((item, index) => {
              const isOpen = openId === item.id;
              return (
                <Reveal
                  key={item.id}
                  className={cn(styles.item, isOpen && styles.itemOpen)}
                  scrub={false}
                  y={24}
                  delay={index * 0.05}
                >
                  <h3>
                    <button
                      type="button"
                      className={styles.trigger}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      onClick={() => toggle(item.id)}
                    >
                      {item.question}
                      <span className={styles.icon} aria-hidden="true">
                        <Icon name="plus" size={18} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    className={cn(styles.panel, isOpen && styles.panelOpen)}
                  >
                    <div className={styles.panelInner}>
                      <p className={styles.answer}>{item.answer}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
