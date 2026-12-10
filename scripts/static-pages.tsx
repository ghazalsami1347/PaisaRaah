import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { renderToString } from 'react-dom/server';
import { loadEnv } from 'vite';
import { App } from '../src/App';
import { homeLabel } from '../src/components/Breadcrumb';
import { heroSizes, heroSrcSet } from '../src/config/hero';
import { isGuide, legalPages, pagePath, pages, siteConfig, type Lang } from '../src/config/site';
import { copy } from '../src/i18n/copy';
import { guides } from '../src/i18n/guides';
import { policies } from '../src/i18n/policies';

const dist = 'dist';
const bundledAssets = await readdir(join(dist, 'assets'));
const config = siteConfig(loadEnv('production', process.cwd()));
const template = await readFile(join(dist, 'index.html'), 'utf8');
const languages: Lang[] = ['en', 'hi'];
const escape = (s: string) => s.replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]!);
const absolute = (path: string) => config.siteUrl + '/' + path;

for (const lang of languages) {
  const t = copy[lang];
  for (const page of pages) {
    const path = pagePath(page, lang);
    const depth = path.split('/').filter(Boolean).length;
    const prefix = '../'.repeat(depth) || './';
    const home = page === 'home';
    const { name, description, label } = page === 'home' ? {
      name: lang === 'en' ? 'Personal Loan Enquiry & EMI Calculator' : 'पर्सनल लोन की पूछताछ और ईएमआई कैलकुलेटर',
      description: t.hero.body,
      label: homeLabel(lang),
    } : isGuide(page) ? {
      name: guides[lang][page].title,
      description: guides[lang][page].summary,
      label: guides[lang][page].label,
    } : {
      name: t.footer.legal[legalPages.indexOf(page)],
      description: policies[lang][page].summary,
      label: t.footer.legal[legalPages.indexOf(page)],
    };
    const title = home ? 'PaisaRaah | ' + name : name + ' | PaisaRaah';
    const canonical = config.siteUrl ? absolute(path) : '';
    const organization = home && lang === 'en' && canonical ? {
      '@type': 'Organization', '@id': canonical + '#organization', name: 'PaisaRaah',
      url: canonical, logo: absolute('assets/brand/mark.png'),
    } : null;
    const trail = !home && canonical ? {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: homeLabel(lang), item: absolute(pagePath('home', lang)) },
        { '@type': 'ListItem', position: 2, name: label, item: canonical },
      ],
    } : null;
    const graph = {
      '@context': 'https://schema.org',
      '@graph': [{
        '@type': home ? 'WebSite' : page === 'contact' ? 'ContactPage' : 'WebPage',
        name: home ? 'PaisaRaah' : name,
        inLanguage: lang + '-IN',
        ...(canonical ? { url: canonical } : {}),
        ...(organization ? { publisher: { '@id': organization['@id'] } } : {}),
        description,
      }, ...(organization ? [organization] : []), ...(trail ? [trail] : [])],
    };
    const meta = [
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="PaisaRaah">',
      '<meta property="og:title" content="' + escape(title) + '">',
      '<meta property="og:description" content="' + escape(description) + '">',
      '<meta property="og:locale" content="' + lang + '_IN">',
      '<meta property="og:locale:alternate" content="' + (lang === 'en' ? 'hi_IN' : 'en_IN') + '">',
      '<meta name="twitter:card" content="summary_large_image">',
      '<script type="application/ld+json">' + JSON.stringify(graph).replace(/</g, '\\u003c') + '</script>',
    ];
    if (home) {
      const fontBase = lang === 'hi' ? 'noto-sans-devanagari-devanagari-wght-normal-' : 'bricolage-grotesque-latin-wght-normal-';
      const font = bundledAssets.find(name => name.startsWith(fontBase) && name.endsWith('.woff2'));
      if (font) meta.unshift('<link rel="preload" as="font" type="font/woff2" href="' + prefix + 'assets/' + font + '" crossorigin>');
      meta.unshift('<link rel="preload" as="image" type="image/avif" fetchpriority="high" href="' +
        prefix + 'assets/photography/hero-760.avif" imagesrcset="' + escape(heroSrcSet(prefix, 'avif')) +
        '" imagesizes="' + escape(heroSizes) + '">');
    }
    if (canonical) {
      meta.push('<link rel="canonical" href="' + escape(canonical) + '">',
        '<meta property="og:url" content="' + escape(canonical) + '">',
        '<meta property="og:image" content="' + escape(absolute('assets/brand/social-' + lang + '.jpg')) + '">',
        '<meta property="og:image:type" content="image/jpeg">',
        '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
        '<meta property="og:image:alt" content="' + escape(t.hero.line) + '">',
        ...languages.map(language => '<link rel="alternate" hreflang="' + language + '-IN" href="' + escape(absolute(pagePath(page, language))) + '">'),
        '<link rel="alternate" hreflang="x-default" href="' + escape(absolute(pagePath(page, 'en'))) + '">');
    }

    const document = template
      .replace('<html lang="en-IN">', '<html lang="' + lang + '-IN" data-root="' + prefix + '">')
      .replaceAll(/(href|src)="\.\/(assets\/|favicon\.png)/g, (_, attribute, asset) => attribute + '="' + prefix + asset)
      .replace(/<title>.*?<\/title>/, () => '<title>' + escape(title) + '</title>')
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, () => '<meta name="description" content="' + escape(description) + '">')
      .replace('<!--page-head-->', () => meta.join('\n    '))
      .replace('<div id="root"></div>', () => '<div id="root">' + renderToString(<App page={page} lang={lang} prefix={prefix} config={config}/>) + '</div>');
    const destination = join(dist, path, 'index.html');
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, document);
  }
}

const urls = config.siteUrl ? languages.flatMap(lang => pages.map(page => '<url><loc>' + escape(absolute(pagePath(page, lang))) + '</loc>' +
  languages.map(language => '<xhtml:link rel="alternate" hreflang="' + language + '-IN" href="' + escape(absolute(pagePath(page, language))) + '"/>').join('') +
  '<xhtml:link rel="alternate" hreflang="x-default" href="' + escape(absolute(pagePath(page, 'en'))) + '"/></url>')) : [];
await writeFile(join(dist, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls.join('\n') + '\n</urlset>\n');
await writeFile(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n' + (config.siteUrl ? 'Sitemap: ' + absolute('sitemap.xml') + '\n' : ''));
console.log('Generated ' + (pages.length * languages.length) + ' crawlable English and Hindi pages.');
