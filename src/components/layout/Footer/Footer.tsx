import { Container, Icon } from '@/components/common';
import { navLinks } from '@/data/navigation';
import { siteConfig } from '@/data/site';
import { whatsappLink } from '@/services/whatsapp';
import logo from '@/assets/images/logo-luciana-reis.png';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <img src={logo} alt={siteConfig.shortName} className={styles.logo} width={200} height={42} />
            <p className={styles.tagline}>{siteConfig.tagline}</p>
            <div className={styles.social}>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Instagram de Luciana Reis"
              >
                <Icon name="instagram" size={20} />
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="WhatsApp de Luciana Reis"
              >
                <Icon name="whatsapp" size={20} />
              </a>
            </div>
          </div>

          <nav aria-label="Rodapé">
            <h2 className={styles.colTitle}>Navegação</h2>
            <ul className={styles.list}>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#contato">Contato</a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className={styles.colTitle}>Contato</h2>
            <ul className={styles.list}>
              <li>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                  <Icon name="whatsapp" size={18} /> {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className={styles.contactItem}>
                  <Icon name="mail" size={18} /> {siteConfig.email}
                </a>
              </li>
              <li>
                <span className={styles.contactItem}>
                  <Icon name="map-pin" size={18} /> {siteConfig.city} — {siteConfig.region}, {siteConfig.country}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {year} {siteConfig.shortName}. Todos os direitos reservados.
          </span>
          <span>
            {siteConfig.role} · desde {siteConfig.foundedYear}
          </span>
        </div>
      </Container>
    </footer>
  );
}
