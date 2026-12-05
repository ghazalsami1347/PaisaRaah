import type { Lang } from '../config/site';

export function homeLabel(lang: Lang) {
  return lang === 'hi' ? 'मुख्य पेज' : 'Home';
}

export function Breadcrumb({ lang, home, current }: { lang: Lang; home: string; current: string }) {
  return <nav className="breadcrumb" aria-label={lang === 'hi' ? 'पेज का रास्ता' : 'Breadcrumb'}>
    <ol><li><a href={home}>{homeLabel(lang)}</a></li><li aria-current="page">{current}</li></ol>
  </nav>;
}
