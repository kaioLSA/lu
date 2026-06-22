import { useState, type FormEvent } from 'react';
import { Section, Container, SectionHeading, Button, Icon } from '@/components/common';
import { Reveal } from '@/components/animations';
import { siteConfig } from '@/data/site';
import { services } from '@/data/services';
import { buildWhatsAppLink } from '@/services/whatsapp';
import styles from './Contact.module.css';

interface FormState {
  name: string;
  phone: string;
  service: string;
  message: string;
}

const initialState: FormState = { name: '', phone: '', service: services[0].title, message: '' };

export function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const channels = [
    {
      icon: 'whatsapp' as const,
      label: 'WhatsApp',
      value: siteConfig.whatsappDisplay,
      href: buildWhatsAppLink(),
    },
    {
      icon: 'instagram' as const,
      label: 'Instagram',
      value: siteConfig.instagramHandle,
      href: siteConfig.instagram,
    },
    {
      icon: 'mail' as const,
      label: 'E-mail',
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: 'map-pin' as const,
      label: 'Atendimento',
      value: `${siteConfig.city} e região`,
      href: undefined,
    },
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Por favor, informe o seu nome.';
    if (!form.message.trim()) nextErrors.message = 'Conte um pouco sobre o que você precisa.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message =
      `Olá, Luciana! Meu nome é ${form.name}.` +
      `\nServiço de interesse: ${form.service}.` +
      (form.phone ? `\nTelefone: ${form.phone}.` : '') +
      `\n\n${form.message}`;

    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
  };

  const update = (field: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <Section id="contato" variant="alt" aria-labelledby="contact-title">
      <Container>
        <div className={styles.layout}>
          <div className={styles.info}>
            <SectionHeading
              id="contact-title"
              align="left"
              eyebrow="Contato"
              title="Vamos começar a sua transformação"
            />
            <p className={styles.infoText}>
              Preencha o formulário ou escolha um dos canais abaixo. Retorno o seu contato o quanto
              antes, com toda a atenção que o seu lar merece.
            </p>

            <div className={styles.channels}>
              {channels.map((channel, index) => {
                const content = (
                  <>
                    <span className={styles.channelIcon}>
                      <Icon name={channel.icon} size={22} />
                    </span>
                    <span>
                      <span className={styles.channelLabel} style={{ display: 'block' }}>
                        {channel.label}
                      </span>
                      <span className={styles.channelValue}>{channel.value}</span>
                    </span>
                  </>
                );
                return (
                  <Reveal key={channel.label} scrub={false} y={20} delay={index * 0.06}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.channel}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className={styles.channel}>{content}</div>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal scrub={false} y={36}>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="name">
                    Nome *
                  </label>
                  <input
                    id="name"
                    className={styles.input}
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <span id="name-error" className={styles.error}>
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="phone">
                    Telefone
                  </label>
                  <input
                    id="phone"
                    className={styles.input}
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    autoComplete="tel"
                    placeholder="(11) 90000-0000"
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="service">
                  Serviço de interesse
                </label>
                <select
                  id="service"
                  className={styles.select}
                  value={form.service}
                  onChange={(e) => update('service', e.target.value)}
                >
                  {services.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                  <option value="Outro / não sei ainda">Outro / não sei ainda</option>
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="message">
                  Mensagem *
                </label>
                <textarea
                  id="message"
                  className={styles.textarea}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="Conte um pouco sobre a sua casa e o que você gostaria de organizar..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <span id="message-error" className={styles.error}>
                    {errors.message}
                  </span>
                )}
              </div>

              <Button type="submit" variant="gold" fullWidth icon={<Icon name="whatsapp" size={20} />}>
                Enviar pelo WhatsApp
              </Button>
              <p className={styles.privacy}>
                Ao enviar, você será direcionada ao WhatsApp com a sua mensagem já preenchida.
              </p>
            </form>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
