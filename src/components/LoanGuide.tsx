import type { ReactNode } from 'react';
import { Breadcrumb } from './Breadcrumb';
import { guidePages, type GuidePage, type Lang, type Page } from '../config/site';
import { Calculator } from '../features/emi-calculator/Calculator';
import { copy } from '../i18n/copy';
import { guides, loanFactsUrl } from '../i18n/guides';

export function LoanGuide({ page, lang, home, path, action }: {
  page: GuidePage; lang: Lang; home: string; path: (page: Page) => string; action: ReactNode;
}) {
  const guide = guides[lang][page];
  const t = copy[lang];
  const isCalculator = page === 'personal-loan-emi-calculator';
  return <article className="guide">
    <header className="guide-opening">
      <div className="wrap">
        <Breadcrumb lang={lang} home={home} current={guide.label}/>
        <h1>{guide.heading}</h1>
        <p>{guide.summary}</p>
        {page === 'personal-loan-enquiry' && action}
      </div>
    </header>
    {isCalculator && <Calculator t={t} enquiryHref={home + '#enquiry'}/>}
    <div className="wrap section-pad guide-layout">
      <div className="guide-text">
        {guide.sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
        {page === 'personal-loan-interest-rates' && <p className="guide-reference">
          <a href={loanFactsUrl}>{lang === 'hi' ? 'Key Facts Statement पर RBI की जानकारी' : 'RBI guidance on Key Facts Statements'}</a>
        </p>}
      </div>
      <aside className="guide-related" aria-labelledby="related-guides">
        <h2 id="related-guides">{lang === 'hi' ? 'और जानकारी' : 'Read next'}</h2>
        <ul>{guidePages.filter(item => item !== page).map(item =>
          <li key={item}><a href={path(item)}>{guides[lang][item].label}</a></li>)}
          <li><a href={path('disclosures')}>{t.footer.legal[2]}</a></li>
          <li><a href={path('privacy')}>{t.footer.legal[0]}</a></li>
        </ul>
        {page === 'personal-loan-interest-rates' && action}
      </aside>
    </div>
  </article>;
}
