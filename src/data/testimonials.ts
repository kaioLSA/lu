import type { Testimonial } from '@/types';
import gabriela from '@/assets/images/testimonials/gabriela.jpg';
import juliana from '@/assets/images/testimonials/juliana.jpg';
import elizabeth from '@/assets/images/testimonials/elizabeth.jpg';
import saulo from '@/assets/images/testimonials/saulo.jpg';
import patricia from '@/assets/images/testimonials/patricia.jpg';
import dulce from '@/assets/images/testimonials/dulce.jpg';

export const testimonials: Testimonial[] = [
  {
    id: 'gabriela',
    name: 'Gabriela Benoliel',
    role: 'Cliente — Organização residencial',
    quote:
      'A Luciana transformou completamente a minha casa. Profissionalismo, sensibilidade e um olhar refinado para cada detalhe. Hoje tenho muito mais leveza na minha rotina.',
    avatar: gabriela,
    rating: 5,
  },
  {
    id: 'juliana',
    name: 'Juliana Kelly',
    role: 'Cliente — Pós-mudança',
    quote:
      'Mudança é sempre um caos, mas com a Luciana foi tranquilo. Ela organizou tudo com uma eficiência impressionante e me ensinou a manter cada coisa no lugar.',
    avatar: juliana,
    rating: 5,
  },
  {
    id: 'elizabeth',
    name: 'Elizabeth Tsingas',
    role: 'Cliente — Organização residencial',
    quote:
      'Pontualidade, capricho e muito carinho com o nosso lar. O resultado superou todas as expectativas. Recomendo de olhos fechados.',
    avatar: elizabeth,
    rating: 5,
  },
  {
    id: 'saulo',
    name: 'Saulo Andrade',
    role: 'Cliente — Marcenaria inteligente',
    quote:
      'O projeto de marcenaria foi pensado nos mínimos detalhes. Aproveitamos cada centímetro e o acabamento ficou impecável. Trabalho de altíssimo nível.',
    avatar: saulo,
    rating: 5,
  },
  {
    id: 'patricia',
    name: 'Patrícia Moraes',
    role: 'Cliente — Organização residencial',
    quote:
      'Mais do que organizar, a Luciana entende a sua rotina e cria soluções que fazem sentido para a sua vida. Atendimento humano e extremamente competente.',
    avatar: patricia,
    rating: 5,
  },
  {
    id: 'dulce',
    name: 'Dulce Carvalho',
    role: 'Cliente — Treinamento doméstico',
    quote:
      'O treinamento da minha equipe elevou totalmente o padrão da casa. A Luciana é generosa em compartilhar conhecimento e o cuidado dela é único.',
    avatar: dulce,
    rating: 5,
  },
];
