import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

/**
 * Registro centralizado dos plugins do GSAP.
 * Importe `gsap`, `ScrollTrigger` e `useGSAP` a partir deste módulo
 * para garantir que os plugins estejam registrados uma única vez.
 */
gsap.registerPlugin(ScrollTrigger, useGSAP);

// Defaults globais de easing para manter consistência entre animações.
gsap.defaults({ ease: 'power3.out', duration: 1 });

export { gsap, ScrollTrigger, useGSAP };
