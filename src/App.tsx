import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Globe2, Plus } from 'lucide-react';
import { Brand } from './components/Brand';
import { Breadcrumb } from './components/Breadcrumb';
import { LoanGuide } from './components/LoanGuide';
import { isGuide, legalPages, pagePath, type Lang, type Page, type SiteConfig } from './config/site';
import { heroSizes, heroSrcSet } from './config/hero';
import { Calculator } from './features/emi-calculator/Calculator';
import { Enquiry } from './features/enquiry/Enquiry';
import { attribution } from './features/enquiry/model';
import { copy } from './i18n/copy';
import { guides, loanFactsUrl } from './i18n/guides';
import { policies } from './i18n/policies';
import { analyticsConsent, track } from './lib/analytics';
import { rupees } from './lib/finance';

const navIds = ['how-it-works', 'calculator', 'faq'];
const lifeScenes = ['home', 'education', 'wedding'];
type Props = { page: Page; lang: Lang; prefix: string; config: SiteConfig };

function Kicker({ children }: { children: ReactNode }) {
  return <p className="kicker"><span aria-hidden="true">✳</span>{children}</p>;
}

export function App({ page, lang, prefix, config }: Props) {
  const t = copy[lang];
  const [analyticsAllowed, setAnalyticsAllowed] = useState<boolean | null>(null);
  const [sticky, setSticky] = useState(false);
  const other = lang === 'en' ? 'hi' : 'en';
  const home = prefix + pagePath('home', lang);
  const path = (to: Page, language = lang) => prefix + pagePath(to, language);
  const nearby = (id: string) => (page === 'home' || (page === 'personal-loan-emi-calculator' && id === 'calculator') ? '' : home) + '#' + id;
  const asset = (file: string) => prefix + 'assets/' + file;
  const enquiryUrl = nearby('enquiry');
  const mark = asset('brand/mark.webp');

  useEffect(() => {
    if (page !== 'home' || !('IntersectionObserver' in window)) return;
    const form = document.getElementById('enquiry');
    const heroAction = document.querySelector('.hero-actions');
    const footer = document.querySelector('footer');
    if (!form || !heroAction || !footer) return;
    const visible = new Map<Element, boolean>([[heroAction, true], [form, false], [footer, false]]);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) visible.set(entry.target, entry.isIntersecting);
      setSticky(![...visible.values()].some(Boolean));
    }, { rootMargin: '0px 0px 48px 0px' });
    visible.forEach((_, element) => observer.observe(element));
    return () => observer.disconnect();
  }, [page]);

  function switchLanguage(event: MouseEvent<HTMLAnchorElement>) {
    try { localStorage.setItem('paisaraah-language', other); } catch { /* optional preference */ }
    track('language_switched', { language: other });
    const here = new URL(location.href);
    const destination = new URL(event.currentTarget.href);
    for (const [key, value] of Object.entries(attribution(here.href))) {
      if (key.startsWith('utm_') && value) destination.searchParams.set(key, value);
    }
    if (navIds.includes(here.hash.slice(1)) || here.hash === '#enquiry') destination.hash = here.hash;
    event.currentTarget.href = destination.href;
  }

  function primary(placement: string, extra = '') {
    return <a className={'btn btn-yellow ' + extra} href={enquiryUrl} onClick={() => track('cta_clicked', { placement })}>
      {t.offer}<ArrowUpRight size={20} aria-hidden="true"/>
    </a>;
  }

  function languageLink() {
    return <a className="language" aria-label={t.language} href={path(page, other)} lang={other} hrefLang={other} onClick={switchLanguage}>
      <Globe2 size={18} aria-hidden="true"/>{t.languageShort}
    </a>;
  }

  function setConsent(allow: boolean) {
    analyticsConsent(config.analytics, allow);
    setAnalyticsAllowed(allow);
  }

  return <>
    <a className="skip" href="#main">{t.skip}</a>
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand href={home} mark={mark}/>
        <nav className="header-nav" aria-label={lang === 'en' ? 'Main navigation' : 'मुख्य नेविगेशन'}>
          {t.nav.map((label, index) => <a href={nearby(navIds[index])} key={label}>{label}</a>)}
        </nav>
        <div className="header-tools">{languageLink()}{primary('header', 'header-cta')}</div>
      </div>
    </header>

    <main id="main">
      {page === 'home' ? <>
        <section className="hero" aria-labelledby="campaign-title">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <Kicker>{t.hero.eyebrow}</Kicker>
              <h1 id="campaign-title"><span>{t.hero.first}</span><span>{t.hero.second}</span></h1>
              <p className="campaign-line">{t.hero.line}</p>
              <p className="hero-body">{t.hero.body}</p>
              <div className="hero-actions">
                {primary('hero')}
                <a className="hero-secondary" href="#how-it-works" onClick={() => track('cta_clicked', { placement: 'hero_process' })}>{t.hero.how}<ArrowDown size={16} aria-hidden="true"/></a>
              </div>
            </div>
            <div className="hero-art">
              <div className="hero-disc" aria-hidden="true"/>
              <span className="hero-spark hero-spark-large" aria-hidden="true">✳</span>
              <span className="hero-spark hero-spark-small" aria-hidden="true">✦</span>
              <picture>
                <source type="image/avif" srcSet={heroSrcSet(prefix, 'avif')} sizes={heroSizes} />
                <img src={asset('photography/hero-760.webp')} srcSet={heroSrcSet(prefix, 'webp')} sizes={heroSizes}
                  width="1120" height="1400" alt={t.hero.artwork} fetchPriority="high" />
              </picture>
            </div>
          </div>
          <div className="hero-rail" aria-hidden="true"><div className="wrap"><b>✳</b><span>Kam Byaaj. Bade Sapne.</span><i/><span lang="hi">कम ब्याज। बड़े सपने।</span><b>✴</b></div></div>
        </section>

        <section className="interest section-pad" aria-labelledby="interest-title">
          <div className="wrap interest-layout">
            <div className="interest-copy">
              <Kicker>{t.interest.eyebrow}</Kicker>
              <h2 id="interest-title">{t.interest.title}</h2>
              <p>{t.interest.body}</p>
              <p className="interest-note">{t.interest.note}</p>
              <a className="resource-link" href={path('personal-loan-interest-rates')}>{guides[lang]['personal-loan-interest-rates'].label}<ArrowUpRight size={15} aria-hidden="true"/></a>
            </div>
            {config.offer ? <div className="offer-facts">
              {config.offer.annualRate !== undefined && <strong>{config.offer.annualRate}% <small>{t.interest.rate}</small></strong>}
              {config.offer.apr !== undefined && <p>{t.interest.apr} · {config.offer.apr}%</p>}
              {config.offer.minimum !== undefined && config.offer.maximum !== undefined && <p>{t.interest.amount} · {rupees.format(config.offer.minimum)} – {rupees.format(config.offer.maximum)}</p>}
              {config.offer.minMonths !== undefined && config.offer.maxMonths !== undefined && <p>{t.interest.tenure} · {config.offer.minMonths}–{config.offer.maxMonths}</p>}
              <p>{config.offer.fees[lang]}</p><p>{config.offer.eligibility[lang]}</p><p>{config.offer.conditions[lang]}</p>
            </div> : <div className="interest-art" aria-hidden="true">
              <img className="percent-art" src={asset('illustrations/percent.webp')} alt="" width="680" height="550" loading="lazy" decoding="async"/>
            </div>}
          </div>
        </section>

        <Enquiry t={t} lang={lang} config={config} privacy={path('privacy')} successArt={asset('illustrations/success.webp')}/>

        <section className="life section-pad" aria-labelledby="life-title">
          <div className="wrap">
            <div className="life-heading"><div><Kicker>{t.life.eyebrow}</Kicker><h2 id="life-title">{t.life.title}</h2></div><p>{t.life.body}</p></div>
            <div className="life-grid">
              {lifeScenes.map((file, index) => <figure className={'life-' + file} key={file}>
                <picture><source media="(max-width: 670px)" srcSet={asset('photography/' + file + '-480.webp')}/>
                  <img src={asset('photography/' + file + '-768.webp')} width="768" height={file === 'wedding' ? 512 : 768} loading="lazy" decoding="async" alt={t.life.alt[index]}/></picture>
                <figcaption><span>{t.life.tags[index]}</span><strong>{t.life.captions[index]}</strong></figcaption>
              </figure>)}
              <div className="life-aside"><span aria-hidden="true">✳</span><p>{t.life.other}</p></div>
            </div>
          </div>
        </section>

        <section className="process section-pad" id="how-it-works" aria-labelledby="process-title">
          <div className="wrap process-layout">
            <div className="process-copy"><Kicker>{t.process.eyebrow}</Kicker><h2 id="process-title">{t.process.title}</h2><span className="process-arrow" aria-hidden="true">↘</span>
              <ul className="process-resources">
                {(['personal-loan-enquiry', 'personal-loan-documents'] as const).map(guide => <li key={guide}>
                  <a className="resource-link" href={path(guide)}>{guides[lang][guide].label}<ArrowUpRight size={15} aria-hidden="true"/></a>
                </li>)}
              </ul>
            </div>
            <ol>{t.process.steps.map(([title, body], index) => <li key={title}>
              <span className="process-numeral" aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>)}</ol>
          </div>
        </section>

        <Calculator t={t} guide={<a className="resource-link" href={path('personal-loan-emi-calculator')}>
          {guides[lang]['personal-loan-emi-calculator'].label}<ArrowUpRight size={15} aria-hidden="true"/>
        </a>}/>

        <section className="faq section-pad" id="faq" aria-labelledby="faq-title">
          <div className="wrap faq-layout">
            <div><Kicker>{t.faq.eyebrow}</Kicker><h2 id="faq-title">{t.faq.title}</h2></div>
            <div>{t.faq.items.map(([question, answer], index) => <details key={question} onToggle={event => { if (event.currentTarget.open) track('faq_expanded', { question: index + 1 }); }}>
              <summary>{question}<span className="faq-toggle"><Plus size={19} aria-hidden="true"/></span></summary><p>{answer}</p>
            </details>)}</div>
          </div>
        </section>

        <section className="final-cta section-pad" aria-labelledby="final-title">
          <div className="wrap final-inner">
            <div><h2 id="final-title">{t.final.title}</h2><p>{t.final.line}</p>{primary('final')}</div>
            <div className="final-art" aria-hidden="true">
              <picture><source media="(max-width: 730px)" srcSet={asset('illustrations/ribbon-380.webp')}/>
                <img src={asset('illustrations/ribbon-660.webp')} width="660" height="630" alt="" loading="lazy" decoding="async"/>
              </picture>
            </div>
          </div>
        </section>
      </> : isGuide(page) ? <LoanGuide page={page} lang={lang} home={home} prefix={prefix} path={path} action={primary('guide')}/>
      : <article className="legal section-pad">
        <div className="wrap legal-inner">
          <Breadcrumb lang={lang} home={home} current={t.footer.legal[legalPages.indexOf(page)]}/>
          <h1>{t.footer.legal[legalPages.indexOf(page)]}</h1>
          {page === 'contact' && <address className="contact-block">
            <a href={'mailto:' + config.email}>{config.email}</a>
            <span>{config.address[lang]}</span>
          </address>}
          {!config.live && <p className="legal-pending">{t.legal.pending}</p>}
          {policies[lang][page].sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
          {page === 'disclosures' && <p className="guide-reference"><a href={loanFactsUrl}>
            {lang === 'hi' ? 'Key Facts Statement पर RBI की जानकारी' : 'RBI guidance on Key Facts Statements'}
          </a></p>}
          <dl className="business-details">
            <div><dt>{t.legal.business}</dt><dd>{config.business || t.legal.missing}</dd></div>
            {page !== 'contact' && <>
              <div><dt>{t.legal.address}</dt><dd>{config.address[lang]}</dd></div>
              <div><dt>{t.legal.email}</dt><dd><a href={'mailto:' + config.email}>{config.email}</a></dd></div>
            </>}
            {page === 'privacy' && config.retention && <div>
              <dt>{t.legal.retention}</dt><dd>{config.retention + ' ' + t.legal.days}</dd>
            </div>}
          </dl>
        </div>
      </article>}
    </main>

    <footer className="footer">
      <div className="wrap">
        <div className="footer-top"><Brand href={home} mark={mark}/>
          <nav aria-label={lang === 'en' ? 'Footer navigation' : 'फ़ुटर नेविगेशन'}>
            {t.nav.map((label, index) => <a href={nearby(navIds[index])} key={label}>{label}</a>)}
            {legalPages.map((name, index) => <a key={name} href={path(name)}>{t.footer.legal[index]}</a>)}
          </nav>
          {languageLink()}
        </div>
        <address className="footer-contact">
          <a href={'mailto:' + config.email}>{config.email}</a>
          <span>{config.address[lang]}</span>
        </address>
        <div className="footer-bottom"><p>{t.footer.note}</p><span>© 2026 PaisaRaah</span></div>
        {config.analytics && <details className="analytics-settings"><summary>{t.footer.analytics}</summary><p>{t.footer.analyticsText}</p>
          <div><button aria-pressed={analyticsAllowed === true} onClick={() => setConsent(true)}>{t.footer.optIn}</button><button aria-pressed={analyticsAllowed === false} onClick={() => setConsent(false)}>{t.footer.optOut}</button></div>
        </details>}
      </div>
    </footer>
    {page === 'home' && sticky && <aside className="mobile-enquiry">{primary('mobile_sticky')}</aside>}
  </>;
}
