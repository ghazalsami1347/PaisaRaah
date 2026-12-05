export const heroSizes = '(max-width: 730px) min(90vw, 416px), (max-width: 1023px) 440px, (max-width: 1440px) 49vw, 710px';

export function heroSrcSet(prefix: string, format: 'avif' | 'webp') {
  return [420, 760, 1120].map(width => prefix + 'assets/photography/hero-' + width + '.' + format + ' ' + width + 'w').join(', ');
}
