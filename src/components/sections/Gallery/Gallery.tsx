import { useMemo, useState } from 'react';
import { cn } from '@/utils/cn';
import { Section, Container, SectionHeading, LazyImage } from '@/components/common';
import { Reveal } from '@/components/animations';
import { galleryItems } from '@/data/gallery';
import type { GalleryItem } from '@/types';
import styles from './Gallery.module.css';

type Filter = 'todos' | GalleryItem['category'];

const filters: { id: Filter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'organizacao', label: 'Organização' },
  { id: 'marcenaria', label: 'Marcenaria' },
  { id: 'treinamento', label: 'Treinamentos' },
];

// Itens que ocupam duas linhas para um layout editorial dinâmico.
const tallItems = new Set(['g1', 'g5', 'g8']);

export function Gallery() {
  const [active, setActive] = useState<Filter>('todos');

  const visibleItems = useMemo(
    () => (active === 'todos' ? galleryItems : galleryItems.filter((i) => i.category === active)),
    [active],
  );

  return (
    <Section id="galeria" variant="alt" aria-labelledby="gallery-title">
      <Container>
        <div className={styles.head}>
          <SectionHeading
            id="gallery-title"
            align="left"
            eyebrow="Galeria"
            title="Transformações que falam por si"
            subtitle="Um recorte de projetos reais de organização, marcenaria e treinamentos."
          />

          <div className={styles.filters} role="group" aria-label="Filtrar galeria por categoria">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={cn(styles.filter, active === filter.id && styles.filterActive)}
                aria-pressed={active === filter.id}
                onClick={() => setActive(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid} key={active}>
          {visibleItems.map((item, index) => (
            <Reveal
              key={item.id}
              className={cn(styles.item, tallItems.has(item.id) && styles.tall)}
              scrub={false}
              y={30}
              delay={(index % 4) * 0.06}
            >
              <LazyImage
                src={item.src}
                alt={item.alt}
                sizes="(max-width: 768px) 50vw, (max-width: 1040px) 33vw, 25vw"
              />
              <span className={styles.caption}>
                <span className={styles.captionDot} aria-hidden="true" />
                {item.caption}
              </span>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
