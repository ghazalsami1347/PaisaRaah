import { useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Lang } from '../../config/site';
import type { SiteCopy } from '../../i18n/copy';
import { emiComparisons } from '../../i18n/guides';
import { calculateEmi, emiExample, rupees } from '../../lib/finance';
import { track } from '../../lib/analytics';

const maxLoanAmount = 500_000;
const formattedLimit = rupees.format(maxLoanAmount);
const controls = [
  { min: 1000, max: maxLoanAmount, step: 1000 },
  { min: 0, max: 50, step: 0.01 },
  { min: 1, max: 120, step: 1 },
] as const;

const exampleTerms = emiExample.terms.flatMap(months => {
  const estimate = calculateEmi(emiExample.amount, emiExample.rate, months);
  return estimate ? [{ months, ...estimate }] : [];
});
const smallerLoan = { amount: 30_000, months: 12 };
const smallerLoanEstimate = calculateEmi(smallerLoan.amount, emiExample.rate, smallerLoan.months);

export function Calculator({ t, guide, enquiryHref = '#enquiry', exampleLang }: {
  t: SiteCopy; guide?: ReactNode; enquiryHref?: string; exampleLang?: Lang;
}) {
  const [values, setValues] = useState([String(emiExample.amount), String(emiExample.rate), '24']);
  const result = useRef<HTMLDivElement>(null);
  const q = t.emi;
  const comparison = exampleLang && emiComparisons[exampleLang];
  const [principal, rate, months] = values.map(Number);
  const aboveLimit = principal > maxLoanAmount;
  const estimate = values.every(value => value.trim() !== '') && principal > 0 && !aboveLimit ? calculateEmi(principal, rate, months) : null;

  function setValue(index: number, value: string) {
    setValues(current => current.map((item, idx) => idx === index ? value : item));
  }

  function loadExample(amount: number, months: number) {
    setValues([String(amount), String(emiExample.rate), String(months)]);
    result.current?.focus();
    track('emi_calculator_interacted');
  }

  return <section className="calculator section-pad" id="calculator" aria-labelledby="emi-title">
    <div className="wrap">
      <p className="kicker"><span aria-hidden="true">✳</span>{q.eyebrow}</p>
      <h2 id="emi-title">{q.title}</h2>
      <p className="calculator-intro">{q.intro}</p>
      {guide}
      <div className="calculator-layout">
        <div className="calculator-inputs">
          {controls.map(({ min, max, step }, index) => <div className="calculator-control" key={q.labels[index]}>
            <div><label htmlFor={'emi-' + index}>{q.labels[index]}</label>
              <input type="number" step={index === 1 ? 'any' : 1} min={index === 1 ? 0 : 1} max={index === 0 ? max : undefined}
                aria-describedby={index === 0 ? 'emi-amount-limit' : undefined} aria-invalid={index === 0 && aboveLimit ? true : undefined}
                inputMode={index === 1 ? 'decimal' : 'numeric'} id={'emi-' + index} value={values[index]}
                onBlur={() => track('emi_calculator_interacted')} onChange={event => setValue(index, event.target.value)} />
            </div>
            <input type="range" min={min} max={max} step={step} value={Math.min(max, Math.max(min, Number(values[index])))}
              aria-label={q.slider + ' ' + q.labels[index]} onBlur={() => track('emi_calculator_interacted')} onChange={event => setValue(index, event.target.value)} />
            {index === 0 && <p className="emi-amount-limit" id="emi-amount-limit">{q.amountLimit(formattedLimit)}</p>}
          </div>)}
        </div>
        <div className="calculator-output" ref={result} tabIndex={comparison ? -1 : undefined}>
          <div aria-live="polite" aria-atomic="true">
            {estimate ? <dl><div><dt>{q.outputs[0]}</dt><dd>{rupees.format(estimate.emi)}</dd></div>
              <div><dt>{q.outputs[1]}</dt><dd>{rupees.format(estimate.interest)}</dd></div>
              <div><dt>{q.outputs[2]}</dt><dd>{rupees.format(estimate.total)}</dd></div></dl> :
              <p className="calculator-error">{aboveLimit ? q.amountLimit(formattedLimit) : q.error}</p>}
          </div>
          <p>{q.note}</p>
          <a className="btn btn-yellow" href={enquiryHref} onClick={() => track('cta_clicked', { placement: 'calculator' })}>{t.explore}<ArrowUpRight aria-hidden="true" size={18}/></a>
        </div>
      </div>
      {comparison && <section className="emi-comparison" aria-labelledby="emi-comparison-title">
        <h3 id="emi-comparison-title">{comparison.heading}</h3>
        <p>{comparison.intro}</p>
        <table className="example-table" aria-labelledby="emi-comparison-title">
          <thead><tr>{comparison.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>{exampleTerms.map(({ months, emi, interest }) => <tr key={months}>
            <th scope="row"><button type="button" onClick={() => loadExample(emiExample.amount, months)} aria-label={comparison.useTerm(months)}>
              {comparison.term(months)}
            </button></th>
            <td>{rupees.format(emi)}</td>
            <td>{rupees.format(interest)}</td>
          </tr>)}</tbody>
        </table>
        <p className="example-note">{comparison.note}</p>
      </section>}
      {comparison && smallerLoanEstimate && <section className="emi-comparison" aria-labelledby="emi-small-loan-title">
        <h3 id="emi-small-loan-title">{comparison.smallerLoan.heading}</h3>
        <p>{comparison.smallerLoan.summary(emiExample.rate, smallerLoan.months, rupees.format(smallerLoanEstimate.emi), rupees.format(smallerLoanEstimate.interest))}</p>
        <button className="emi-example-action" type="button" onClick={() => loadExample(smallerLoan.amount, smallerLoan.months)}>
          {comparison.smallerLoan.action}
        </button>
        <p className="example-note">{comparison.note}</p>
      </section>}
    </div>
  </section>;
}
