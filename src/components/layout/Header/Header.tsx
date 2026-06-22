import { useState } from 'react';
import { cn } from '@/utils/cn';
import { Container, Button, Icon } from '@/components/common';
import { useScrolled } from '@/hooks/useScrolled';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { navLinks } from '@/data/navigation';
import { siteConfig } from '@/data/site';
import { whatsappLink } from '@/services/whatsapp';
import logo from '@/assets/images/logo-luciana-reis.png';
import styles from './Header.module.css';

export function Header() {
  const scrolled = useScrolled(32);
  const [menuOpen, setMenuOpen] = useState(false);
  useLockBodyScroll(menuOpen);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={cn(styles.header, scrolled && styles.scrolled, menuOpen && styles.headerMenuOpen)}>
      <Container className={styles.inner}>
        <a href="#inicio" className={styles.logo} aria-label={`${siteConfig.shortName} — início`}>
          <img src={logo} alt={siteConfig.shortName} width={180} height={38} />
        </a>

        <nav className={styles.nav} aria-label="Navegação principal">
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={link.href} className={styles.navLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Button
            as="a"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            variant="gold"
            size="sm"
            icon={<Icon name="whatsapp" size={18} />}
          >
            Fale comigo
          </Button>
        </div>

        <button
          type="button"
          className={styles.burger}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>
      </Container>

      <div
        id="mobile-menu"
        className={cn(styles.mobileMenu, menuOpen && styles.mobileMenuOpen)}
        aria-hidden={!menuOpen}
      >
        <Container className={styles.mobileInner}>
          <ul className={styles.mobileList}>
            {navLinks.map((link, index) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={styles.mobileLink}
                  onClick={closeMenu}
                  data-index={String(index + 1).padStart(2, '0')}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.mobileMeta}>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
              <Icon name="whatsapp" size={20} /> {siteConfig.whatsappDisplay}
            </a>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              <Icon name="instagram" size={20} /> {siteConfig.instagramHandle}
            </a>
          </div>
        </Container>
      </div>
    </header>
  );
}
