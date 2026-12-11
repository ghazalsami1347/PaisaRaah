import type { ReactNode } from 'react';
import { Breadcrumb } from './Breadcrumb';
import { guidePages, type GuidePage, type Lang, type Page } from '../config/site';
import { Calculator } from '../features/emi-calculator/Calculator';
import { copy } from '../i18n/copy';
import { emiComparisons, guides, loanDocumentChecklist, loanFactsUrl, loanFeeExamples } from '../i18n/guides';
import { emiExample, rupees } from '../lib/finance';

const approvedLoan = 100_000;
const processingFee = 2_000;
const feeExampleAmounts = [approvedLoan, processingFee, approvedLoan - processingFee];
const videoPath = 'assets/video/personal-loan-emi-hindi';
const videoVersion = '?rate=' + emiExample.rate;

export function LoanGuide({ page, lang, home, prefix, path, action }: {
  page: GuidePage; lang: Lang; home: string; prefix: string; path: (page: Page, language?: Lang) => string; action: ReactNode;
}) {
  const guide = guides[lang][page];
  const t = copy[lang];
  const isCalculator = page === 'personal-loan-emi-calculator';
  const isRates = page === 'personal-loan-interest-rates';
  const isDocuments = page === 'personal-loan-documents';
  const fees = loanFeeExamples[lang];
  const documents = loanDocumentChecklist[lang];
  return <article className="guide">
    <header className="guide-opening">
      <div className="wrap">
        <Breadcrumb lang={lang} home={home} current={guide.label}/>
        <h1>{guide.heading}</h1>
        <p>{guide.summary}</p>
        {page === 'personal-loan-enquiry' && action}
      </div>
    </header>
    {isCalculator && <Calculator t={t} enquiryHref={home + '#enquiry'} exampleLang={lang}/>}
    <div className="wrap section-pad guide-layout">
      <div className="guide-text">
        {isCalculator && (lang === 'hi' ? <section className="guide-video" id="emi-video" aria-labelledby="emi-video-title">
          <video controls playsInline preload="none" width="720" height="1280" poster={prefix + videoPath + '.webp' + videoVersion}
            aria-labelledby="emi-video-title" aria-describedby="emi-video-description">
            <source src={prefix + videoPath + '.mp4' + videoVersion} type="video/mp4"/>
          </video>
          <div>
            <h2 id="emi-video-title">{emiComparisons.hi.video}</h2>
            <p id="emi-video-description">₹1 लाख और {emiExample.rate}% सालाना ब्याज पर तीन अलग-अलग अवधियों की किस्त देखें। सभी आँकड़े ऊपर की तालिका में भी हैं।</p>
            <a href={prefix + videoPath + '.mp4' + videoVersion} download>वीडियो डाउनलोड करें</a>
          </div>
        </section> : <p className="guide-video-link"><a href={path(page, 'hi') + '#emi-video'}>{emiComparisons.en.video}</a></p>)}
        {isDocuments && <section>
          <h2>{documents.heading}</h2>
          <ul className="guide-checklist">{documents.items.map(([label, text]) => <li key={label}><strong>{label}.</strong> {text}</li>)}</ul>
        </section>}
        {guide.sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
        {page === 'personal-loan-enquiry' && <p className="guide-reference">
          <a href={path('personal-loan-documents')}>{guides[lang]['personal-loan-documents'].label}</a>
        </p>}
        {isDocuments && <section>
          <h2>{documents.sources}</h2>
          <p>{documents.lenderLinks}</p>
          <ul className="guide-checklist guide-reference">
            <li><a href="https://www.icici.bank.in/personal-banking/loans/personal-loan/documentation">ICICI Bank</a></li>
            <li><a href="https://www.axis.bank.in/loans/personal-loan/personal-loan-for-salaried">Axis Bank</a></li>
          </ul>
        </section>}
        {isRates && <>
          <section aria-labelledby="loan-fee-example">
            <h2 id="loan-fee-example">{fees.heading}</h2>
            <p>{fees.intro}</p>
            <table className="example-table fee-example" aria-labelledby="loan-fee-example">
              <tbody>{fees.labels.map((label, index) => <tr key={label}>
                <th scope="row">{label}</th><td>{rupees.format(feeExampleAmounts[index])}</td>
              </tr>)}</tbody>
            </table>
            <p>{fees.takeaway}</p>
          </section>
          <section>
            <h2>{fees.checklistHeading}</h2>
            <ul className="guide-checklist">{fees.checklist.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="guide-reference"><a href={loanFactsUrl}>{fees.source}</a></p>
          </section>
        </>}
      </div>
      <aside className="guide-related" aria-labelledby="related-guides">
        <h2 id="related-guides">{lang === 'hi' ? 'और जानकारी' : 'Read next'}</h2>
        <ul>{guidePages.filter(item => item !== page).map(item =>
          <li key={item}><a href={path(item)}>{guides[lang][item].label}</a></li>)}
          <li><a href={path('disclosures')}>{t.footer.legal[2]}</a></li>
          <li><a href={path('privacy')}>{t.footer.legal[0]}</a></li>
        </ul>
        {isRates && action}
      </aside>
    </div>
  </article>;
}
