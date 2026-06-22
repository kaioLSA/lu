import { Seo } from '@/components/common/Seo/Seo';
import { Header, Footer, WhatsAppFloat } from '@/components/layout';
import { HomePage } from '@/pages/HomePage';

export function App() {
  return (
    <>
      <Seo />
      <a href="#conteudo" className="u-skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <HomePage />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
