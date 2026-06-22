import { siteConfig } from '@/data/site';

/**
 * Monta o link do WhatsApp (wa.me) com mensagem pré-preenchida.
 * @param message Mensagem opcional; usa a padrão do site quando omitida.
 */
export function buildWhatsAppLink(message: string = siteConfig.whatsappMessage): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsapp}?text=${encoded}`;
}

export const whatsappLink = buildWhatsAppLink();
