import assert from 'node:assert/strict';
import test from 'node:test';
import { currentPage, pagePath, siteConfig } from '../src/config/site';
import { attribution, leadSchema, mobileSchema } from '../src/features/enquiry/model';
import { calculateEmi, rupees } from '../src/lib/finance';

test('EMI uses the reducing-balance calculation and Indian formatting', () => {
  assert.ok(Math.abs(calculateEmi(100000, 12, 24)!.emi - 4707.347) < 0.001);
  assert.equal(rupees.format(500000), '₹5,00,000');
});
test('calculator supports zero interest and rejects unworkable assumptions', () => {
  assert.deepEqual(calculateEmi(12000, 0, 12), { emi: 1000, interest: 0, total: 12000 });
  assert.equal(calculateEmi(12000, 5, 0), null);
  assert.equal(calculateEmi(12000, -3, 12), null);
  assert.equal(calculateEmi(Infinity, 5, 12), null);
});
test('lead accepts Hindi names and optional email, with explicit consent', () => {
  const lead = { fullName: 'अनन्या शर्मा', mobile: '+91 98765-43210', email: '', consent: true };
  assert.deepEqual(leadSchema.parse(lead), { ...lead, mobile: '+919876543210' });
  assert.equal(leadSchema.safeParse({ ...lead, consent: false }).success, false);
  assert.equal(leadSchema.safeParse({ ...lead, email: 'a@' }).success, false);
  assert.equal(leadSchema.safeParse({ ...lead, fullName: '=HYPERLINK' }).success, false);
  assert.equal(mobileSchema.parse('09876543210'), '+919876543210');
  assert.equal(mobileSchema.safeParse('5598765432').success, false);
  assert.equal(mobileSchema.safeParse('91letters9876543210').success, false);
});
test('attribution drops unrelated query data and rejects unsafe campaign parameters', () => {
  const value = attribution('https://demo.example/project/hi/?utm_source=poster&utm_medium=a%40example.com&utm_term=%3Dformula&utm_content=9876543210&email=a%40example.com#step');
  assert.deepEqual(value, { landingPage: 'https://demo.example/project/hi/', utm_source: 'poster', utm_medium: '', utm_campaign: '', utm_content: '', utm_term: '' });
});
test('language and legal paths work under project and root Pages URLs', () => {
  assert.equal(pagePath('privacy', 'hi'), 'hi/privacy/');
  assert.equal(pagePath('personal-loan-emi-calculator', 'hi'), 'hi/personal-loan-emi-calculator/');
  assert.deepEqual(currentPage('/project/hi/personal-loan-interest-rates/', '/project/'), { lang: 'hi', page: 'personal-loan-interest-rates' });
  assert.deepEqual(currentPage('/project/hi/privacy/index.html', '/project/'), { lang: 'hi', page: 'privacy' });
  assert.deepEqual(currentPage('/terms/', '/'), { lang: 'en', page: 'terms' });
});
test('collection requires verified configuration and is always mocked in dev', () => {
  const env = {
    VITE_APPS_SCRIPT_URL: 'https://script.google.com/macros/s/example/exec',
    VITE_BUSINESS_NAME: 'Sample operator', VITE_BUSINESS_ADDRESS: 'Sample address',
    VITE_PRIVACY_EMAIL: 'privacy@example.org', VITE_DATA_RECIPIENTS: 'Sample recipients',
    VITE_DATA_RETENTION_DAYS: '30', VITE_SITE_URL: 'https://test.example/project/',
    VITE_COLLECTION_APPROVED: 'true',
  };
  assert.equal(siteConfig(env).live, true);
  assert.equal(siteConfig({ ...env, VITE_PRIVACY_EMAIL: '' }).live, false);
  assert.equal(siteConfig({ ...env, VITE_APPS_SCRIPT_URL: 'https://other.example/exec' }).live, false);
  assert.equal(siteConfig({ ...env, VITE_COLLECTION_APPROVED: 'false' }).live, false);
  assert.equal(siteConfig(env, true).live, false);
  assert.equal(siteConfig(env, true).mock, true);
  assert.equal(siteConfig({ VITE_GA_MEASUREMENT_ID: 'G-EXAMPLE' }).analytics, '');
  assert.match(siteConfig({}).endpoint, /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/);
  assert.equal(siteConfig({}).email, 'contact@paisaraah.com');
  assert.match(siteConfig({}).address.en, /One BKC.*Plot No. C-66.*Mumbai, Maharashtra 400051/);
  assert.equal(siteConfig({}).live, false);
});
