import type { ProcessStep } from '@/types';

export const processSteps: ProcessStep[] = [
  {
    id: 'diagnostico',
    step: '01',
    title: 'Diagnóstico',
    description:
      'Conversamos sobre a sua rotina, necessidades e desejos. Uma visita técnica revela o potencial de cada ambiente.',
  },
  {
    id: 'planejamento',
    step: '02',
    title: 'Planejamento',
    description:
      'Desenvolvo um projeto personalizado com as melhores soluções de organização e, quando necessário, marcenaria sob medida.',
  },
  {
    id: 'execucao',
    step: '03',
    title: 'Execução',
    description:
      'Mão na massa: categorização, descarte consciente e a implementação de sistemas práticos e bonitos.',
  },
  {
    id: 'manutencao',
    step: '04',
    title: 'Autonomia',
    description:
      'Treino você e a sua equipe para manter a ordem com facilidade, garantindo resultados que permanecem.',
  },
];
