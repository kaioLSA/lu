import type { GalleryItem } from '@/types';
import tacas from '@/assets/images/gallery/organizacao-tacas.jpg';
import panos from '@/assets/images/gallery/organizacao-panos.jpg';
import marcenaria1 from '@/assets/images/gallery/marcenaria-1.jpg';
import marcenaria3 from '@/assets/images/gallery/marcenaria-3.jpg';
import marcenaria4 from '@/assets/images/gallery/marcenaria-4.jpg';
import gaveteiro from '@/assets/images/gallery/marcenaria-gaveteiro.jpg';
import treinamento2 from '@/assets/images/gallery/treinamento-2.jpg';
import treinamento3 from '@/assets/images/gallery/treinamento-3.jpg';

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    src: marcenaria1,
    alt: 'Closet planejado com marcenaria sob medida',
    category: 'marcenaria',
    caption: 'Closet sob medida',
  },
  {
    id: 'g2',
    src: tacas,
    alt: 'Cristaleira organizada com taças dispostas com harmonia',
    category: 'organizacao',
    caption: 'Cristaleira organizada',
  },
  {
    id: 'g3',
    src: gaveteiro,
    alt: 'Gaveteiro planejado com divisórias funcionais',
    category: 'marcenaria',
    caption: 'Gaveteiro funcional',
  },
  {
    id: 'g4',
    src: panos,
    alt: 'Panos de prato dobrados e organizados por categoria',
    category: 'organizacao',
    caption: 'Detalhe da rouparia',
  },
  {
    id: 'g5',
    src: marcenaria4,
    alt: 'Ambiente integrado com marcenaria planejada',
    category: 'marcenaria',
    caption: 'Ambiente integrado',
  },
  {
    id: 'g6',
    src: treinamento2,
    alt: 'Mesa posta durante treinamento de serviço',
    category: 'treinamento',
    caption: 'Serviço de mesa',
  },
  {
    id: 'g7',
    src: marcenaria3,
    alt: 'Armário planejado com iluminação e acabamento sofisticado',
    category: 'marcenaria',
    caption: 'Armário iluminado',
  },
  {
    id: 'g8',
    src: treinamento3,
    alt: 'Rouparia organizada durante treinamento doméstico',
    category: 'treinamento',
    caption: 'Rouparia impecável',
  },
];
