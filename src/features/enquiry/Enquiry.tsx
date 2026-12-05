import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { consentVersion, type Lang, type SiteConfig } from '../../config/site';
import type { SiteCopy } from '../../i18n/copy';
import { track } from '../../lib/analytics';
import { attribution, emailSchema, leadSchema, mobileSchema, nameSchema } from './model';
import { submitMock, submitToAppsScript } from './submit';

const empty = { fullName: '', mobile: '', email: '', consent: false, website: '' };
const fields = ['fullName', 'mobile', 'email'] as const;
const validators = [nameSchema, mobileSchema, emailSchema];
type Status = 'idle' | 'busy' | 'failed' | 'success' | 'demo';

export function Enquiry({ t, lang, config, privacy, successArt }: {
  t: SiteCopy; lang: Lang; config: SiteConfig; privacy: string; successArt: string;
}) {
  const q = t.enquiry;
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(empty);
  const [error, setError] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const heading = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const checkbox = useRef<HTMLInputElement>(null);
  const moveFocus = useRef(false);
  const busy = useRef(false);
  const attempt = useRef('');
  const started = useRef(false);
  const finished = useRef(false);
  const enabled = config.mock || config.live;
  const field = fields[step];
  const completed = status === 'success' || status === 'demo';

  useEffect(() => {
    if (moveFocus.current) { heading.current?.focus(); moveFocus.current = false; }
  }, [step, completed]);

  useEffect(() => {
    if (!completed || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const art = document.querySelector('.success-art');
    if (art) void import('motion/mini').then(({ animate }) => animate(art, { transform: ['scale(.72) rotate(-9deg)', 'scale(1) rotate(0deg)'], opacity: [0, 1] }, { duration: .38 }));
  }, [completed]);

  useEffect(() => {
    const abandoned = () => {
      if (started.current && !finished.current) track('enquiry_abandoned');
    };
    window.addEventListener('pagehide', abandoned);
    return () => window.removeEventListener('pagehide', abandoned);
  }, []);

  function markStart() {
    if (!started.current) {
      started.current = true;
      track('enquiry_started');
    }
  }

  function changeStep(next: number) {
    moveFocus.current = true;
    setError(null);
    setStep(next);
  }

  function report(index: number) {
    setError(index);
    (index === 3 ? checkbox : input).current?.focus();
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (busy.current || !enabled) return;
    const parsedField = validators[step].safeParse(values[field]);
    if (!parsedField.success) { report(step); return; }
    if (step < 2) {
      if (step === 1) setValues(current => ({ ...current, mobile: parsedField.data.slice(3) }));
      markStart();
      track('enquiry_step_completed', { step: step + 1 });
      changeStep(step + 1);
      return;
    }
    if (!values.consent) { report(3); return; }
    const lead = leadSchema.safeParse(values);
    if (!lead.success) {
      const index = lead.error.issues[0]?.path[0] === 'fullName' ? 0 : 1;
      changeStep(index);
      setError(index);
      return;
    }
    markStart();
    if (!attempt.current) {
      attempt.current = crypto.randomUUID();
      track('enquiry_step_completed', { step: 3 });
    }
    busy.current = true;
    setError(null);
    setStatus('busy');
    try {
      const result = config.mock ? await submitMock() : await submitToAppsScript(config.endpoint, {
        ...lead.data, ...attribution(location.href), website: values.website,
        submissionId: attempt.current, consentVersion, language: lang,
      });
      if (!result.ok) { setStatus('failed'); return; }
      finished.current = true;
      if (!result.mock) track('enquiry_successfully_submitted');
      setValues(empty);
      moveFocus.current = true;
      setStatus(result.mock ? 'demo' : 'success');
    } catch {
      setStatus('failed');
    } finally {
      busy.current = false;
    }
  }

  function restart() {
    attempt.current = '';
    started.current = false;
    finished.current = false;
    setStatus('idle');
    changeStep(0);
  }

  return <section className="enquiry section-pad" id="enquiry" aria-labelledby="enquiry-title">
    <div className="wrap enquiry-layout">
      <div className="enquiry-intro">
        <p className="kicker"><span aria-hidden="true">✳</span>{q.eyebrow}</p>
        <h2 id="enquiry-title">{q.title}</h2>
        <p>{q.intro}</p>
        <div className="enquiry-swipe" aria-hidden="true"><span>›</span></div>
      </div>
      <div className="enquiry-panel">
        {!enabled ? <div className="enquiry-closed"><h3>{q.disabled}</h3><a href={privacy}>{q.privacyLink}</a></div> :
          completed ? <div className="completion">
            <img className="success-art" src={successArt} width="230" height="230" alt="" />
            <h3 ref={heading} tabIndex={-1}>{status === 'demo' ? q.demoSuccess : q.success}</h3>
            <p>{status === 'demo' ? q.demoBody : q.successBody}</p>
            <button className="text-btn" type="button" onClick={restart}>{q.restart}</button>
          </div> : <>
            <ol className="enquiry-progress" aria-label={q.eyebrow}>{q.steps.map((label, index) =>
              <li key={label} className={index <= step ? 'reached' : ''} aria-current={index === step ? 'step' : undefined}><span aria-hidden="true">0{index + 1}</span>{label}</li>)}
            </ol>
            <form onSubmit={onSubmit} noValidate aria-busy={status === 'busy'}>
              <div key={step} className="enquiry-step">
                <h3 ref={heading} tabIndex={-1}>{q.heads[step]}</h3>
                <label className="input-label" htmlFor={field}>{q.labels[step]}</label>
                <div className="enquiry-input">
                  {step === 1 && <span aria-hidden="true">+91</span>}
                  <input ref={input} id={field} value={values[field]} name={field} type={['text', 'tel', 'email'][step]}
                    autoComplete={config.mock ? 'off' : ['name', 'tel-national', 'email'][step]} maxLength={[100, 19, 254][step]}
                    placeholder={q.placeholders[step]} required={step < 2} disabled={status === 'busy'}
                    aria-invalid={error === step} aria-describedby={error === step ? 'field-error' : undefined}
                    onChange={event => {
                      const value = event.target.value;
                      markStart();
                      setValues(current => ({ ...current, [field]: value }));
                      if (error === step && validators[step].safeParse(value).success) setError(null);
                    }} />
                </div>
                {error === step && <p className="field-error" id="field-error" role="alert">{q.errors[step]}</p>}
                {step === 2 && <>
                  <div hidden aria-hidden="true"><label htmlFor="website">Website</label><input id="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={event => setValues({ ...values, website: event.target.value })} /></div>
                  <div className="consent-row">
                    <input ref={checkbox} id="consent" type="checkbox" required checked={values.consent} disabled={status === 'busy'} aria-invalid={error === 3} aria-describedby={error === 3 ? 'consent-error' : undefined}
                      onChange={event => {
                        const consent = event.target.checked;
                        setValues(current => ({ ...current, consent }));
                        if (consent && error === 3) setError(null);
                      }} />
                    <div><label htmlFor="consent">{q.consent}</label>{' '}<a href={privacy} target="_blank" rel="noreferrer">{q.privacyLink}</a></div>
                  </div>
                  {error === 3 && <p className="field-error" id="consent-error" role="alert">{q.errors[3]}</p>}
                </>}
              </div>
              {status === 'failed' && <p className="field-error" role="alert">{q.failure}</p>}
              <div className="enquiry-actions">
                {step > 0 && <button className="text-btn" type="button" onClick={() => changeStep(step - 1)} disabled={status === 'busy'}><ArrowLeft size={16} aria-hidden="true"/>{q.back}</button>}
                <button className="btn btn-yellow" type="submit" disabled={status === 'busy'}>
                  {status === 'busy' ? q.loading : step < 2 ? q.next : status === 'failed' ? q.retry : t.offer}
                  {status !== 'busy' && <ArrowRight size={18} aria-hidden="true"/>}
                </button>
              </div>
              {config.mock && <p className="demo-note">{q.demo}</p>}
            </form>
          </>}
      </div>
    </div>
  </section>;
}
