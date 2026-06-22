import { cn } from '@/utils/cn';
import { Icon } from '@/components/common';
import { useScrolled } from '@/hooks/useScrolled';
import { whatsappLink } from '@/services/whatsapp';
import styles from './WhatsAppFloat.module.css';

export function WhatsAppFloat() {
  const visible = useScrolled(600);

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(styles.float, visible && styles.visible)}
      aria-label="Conversar no WhatsApp"
      tabIndex={visible ? 0 : -1}
    >
      <span className={styles.pulse} aria-hidden="true" />
      <Icon name="whatsapp" size={26} />
      <span className={styles.label}>Fale comigo</span>
    </a>
  );
}
