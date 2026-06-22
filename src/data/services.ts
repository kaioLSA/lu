import type { Service } from '@/types';
import organizacao from '@/assets/images/gallery/organizacao-tacas.jpg';
import marcenaria from '@/assets/images/gallery/marcenaria-1.jpg';
import treinamento from '@/assets/images/gallery/treinamento-1.jpg';

export const services: Service[] = [
  {
    id: 'organizacao-residencial',
    title: 'Organização Residencial',
    shortDescription:
      'Atendimento presencial completo para transformar cada ambiente da sua casa em um espaço prático, leve e funcional.',
    features: [
      'Visita técnica e diagnóstico do espaço',
      'Descarte consciente e categorização',
      'Soluções práticas e personalizadas',
      'Treinamento para manutenção da ordem',
    ],
    image: organizacao,
    imageAlt: 'Armário organizado com taças e utensílios dispostos com harmonia',
  },
  {
    id: 'marcenaria-inteligente',
    title: 'Marcenaria Inteligente',
    shortDescription:
      'Planejamento de móveis sob medida com foco em funcionalidade e máximo aproveitamento de cada centímetro.',
    features: [
      'Projeto sob medida para a sua rotina',
      'Aproveitamento inteligente de espaço',
      'Acabamento sofisticado e durável',
      'Integração entre estética e função',
    ],
    image: marcenaria,
    imageAlt: 'Marcenaria planejada sob medida com acabamento sofisticado',
  },
  {
    id: 'treinamentos-domesticos',
    title: 'Treinamentos Domésticos',
    shortDescription:
      'Capacitação de equipes domésticas com técnicas profissionais para manter o padrão e o cuidado do seu lar.',
    features: [
      'Postura e rotina profissional',
      'Técnicas de lavanderia e limpeza',
      'Serviço de mesa e recepção',
      'Organização de rouparia',
    ],
    image: treinamento,
    imageAlt: 'Rouparia organizada durante treinamento doméstico',
  },
];
