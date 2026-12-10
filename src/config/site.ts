export type Lang = 'en' | 'hi';
export const legalPages = ['privacy', 'terms', 'disclosures', 'contact'] as const;
export const guidePages = ['personal-loan-enquiry', 'personal-loan-emi-calculator', 'personal-loan-interest-rates', 'personal-loan-documents'] as const;
export type LegalPage = typeof legalPages[number];
export type GuidePage = typeof guidePages[number];
export type Page = 'home' | LegalPage | GuidePage;
export const pages: Page[] = ['home', ...legalPages, ...guidePages];

export function isGuide(page: Page): page is GuidePage {
  return guidePages.some(guide => guide === page);
}
export const consentVersion = '2026-12-05-v2';

const contactAddress = {
  en: 'One BKC (Bandra Kurla Complex), Plot No. C-66, G Block, Bandra Kurla Complex, Bandra East, Mumbai, Maharashtra 400051',
  hi: 'वन बीकेसी (बांद्रा कुर्ला कॉम्प्लेक्स), प्लॉट नं. C-66, जी ब्लॉक, बांद्रा कुर्ला कॉम्प्लेक्स, बांद्रा पूर्व, मुंबई, महाराष्ट्र 400051',
};
const contactEmail = 'contact@paisaraah.com';
const defaultAppsScriptUrl = 'https://script.google.com/macros/s/AKfycbwmFv5EYy6Iy_Fo3qqcchsIndkUhrJRCccHNmjS-_UVdnSjfBRA4Owue4m9AKaWMq0_/exec';

export interface Offer {
  annualRate?: number;
  apr?: number;
  minimum?: number;
  maximum?: number;
  minMonths?: number;
  maxMonths?: number;
  fees: Record<Lang, string>;
  eligibility: Record<Lang, string>;
  conditions: Record<Lang, string>;
}

const offer: Offer | null = null;

export function siteConfig(env: Record<string, string | boolean | undefined>, dev = false) {
  const get = (key: string) => String(env['VITE_' + key] ?? '').trim();
  const url = get('APPS_SCRIPT_URL') || defaultAppsScriptUrl;
  const endpoint = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url) ? url : '';
  const email = get('PRIVACY_EMAIL');
  const emailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const business = get('BUSINESS_NAME');
  const retention = get('DATA_RETENTION_DAYS');
  const address = get('BUSINESS_ADDRESS');
  const recipients = get('DATA_RECIPIENTS');
  const origin = get('SITE_URL');
  const siteUrl = /^https:\/\/[a-z\d.-]+(?::\d+)?(?:\/[\w./~-]*)?$/i.test(origin) ? origin.replace(/\/$/, '') : '';
  const live = !dev && Boolean(endpoint && emailReady && business && address && recipients && /^[1-9]\d{0,3}$/.test(retention) && siteUrl && get('COLLECTION_APPROVED') === 'true');
  const ga = get('GA_MEASUREMENT_ID');
  const analytics = !dev && /^G-[A-Z\d]+$/.test(ga) && get('ANALYTICS_OPT_IN_ENABLED') === 'true' ? ga : '';
  const publicAddress = address ? { en: address, hi: address } : contactAddress;
  return { endpoint, live, mock: dev, business, address: publicAddress, recipients, retention, email: emailReady ? email : contactEmail, siteUrl, analytics, offer };
}
export type SiteConfig = ReturnType<typeof siteConfig>;

export function pagePath(page: Page, lang: Lang) {
  return (lang === 'hi' ? 'hi/' : '') + (page === 'home' ? '' : page + '/');
}
export function currentPage(pathname: string, base: string): {page: Page; lang: Lang} {
  const tokens = pathname.slice(base.length).replace(/index\.html$/, '').split('/').filter(Boolean);
  const lang = tokens[0] === 'hi' ? 'hi' : 'en';
  const candidate = tokens[lang === 'hi' ? 1 : 0] as Page;
  return { lang, page: pages.includes(candidate) ? candidate : 'home' };
}
