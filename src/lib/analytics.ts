type EventName = 'cta_clicked' | 'enquiry_started' | 'enquiry_step_completed' |
  'enquiry_abandoned' | 'enquiry_successfully_submitted' | 'language_switched' |
  'emi_calculator_interacted' | 'faq_expanded';

let send: ((...args: unknown[]) => void) | undefined;
let active = false;
let initialized = false;

export function analyticsConsent(id: string, allowed: boolean) {
  if (!id) return;
  active = allowed;
  Object.assign(window, { ['ga-disable-' + id]: !allowed });
  if (!allowed || initialized) return;
  initialized = true;
  const queue: unknown[] = [];
  Object.assign(window, { dataLayer: queue });
  // The gtag command queue expects an arguments object.
  send = function () {
    // eslint-disable-next-line prefer-rest-params
    queue.push(arguments);
  };
  send('js', new Date());
  const cleanPage = location.origin + location.pathname;
  send('config', id, { send_page_view: false, page_location: cleanPage, page_referrer: '', allow_google_signals: false, allow_ad_personalization_signals: false });
  send('event', 'page_view', { page_location: cleanPage, page_referrer: '' });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.append(script);
}

export function track(event: EventName, details: { placement?: string; step?: number; language?: string; question?: number } = {}) {
  if (!active) return;
  send?.('event', event, { ...details, page_location: location.origin + location.pathname, page_referrer: '' });
}
