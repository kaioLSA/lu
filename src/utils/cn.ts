/**
 * Concatena classes condicionalmente, ignorando valores falsy.
 * Mantém o JSX limpo sem dependências externas.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
