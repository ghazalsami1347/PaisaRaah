import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createContext, runInContext } from 'node:vm';

const implementation = readFileSync(new URL('../integrations/google-apps-script/Code.gs', import.meta.url), 'utf8');
const siteOrigin = 'https://example.org';
const request = {
  replyOrigin: siteOrigin, nonce: 'a'.repeat(48),
  submissionId: '9130da68-a259-40ab-9c16-58718ed2027c',
  fullName: 'अनन्या शर्मा', mobile: '+91 (98765) 43210', email: '', consent: 'true', consentVersion: '2026-12-05-v2',
  language: 'hi', landingPage: siteOrigin + '/paisaraah/hi/', utm_source: 'campaign', utm_content: '=HYPERLINK',
};

function simulate() {
  const data: string[][] = [];
  const properties = new Map([
    ['SPREADSHEET_ID', 'test-sheet'], ['SITE_ORIGIN', siteOrigin],
    ['SITE_BASE_PATH', '/paisaraah/'], ['COLLECTION_APPROVED', 'true'],
  ]);
  const cache = new Map<string, string>();
  const state = { locked: false, canLock: true, failFlush: false };
  function range(row: number | string, column = 1, size = 1) {
    const rowNumber = typeof row === 'string' ? 1 : row;
    return {
      getValues: () => [data[rowNumber - 1]],
      setValues(rows: string[][]) { data.splice(rowNumber - 1, rows.length, ...rows); },
      getValue() { return (data[rowNumber - 1][column - 1] || '').replace(/^'/, ''); },
      getDisplayValue() { return this.getValue(); },
      setNumberFormat() { return this; },
      createTextFinder(value: string) {
        return {
          matchEntireCell() { return this; }, matchCase() { return this; }, useRegularExpression() { return this; },
          findAll() {
            return data.slice(rowNumber - 1, rowNumber - 1 + size).flatMap((entry, index) =>
              entry[column - 1].replace(/^'/, '') === value ? [{ getRow: () => rowNumber + index }] : []);
          },
        };
      },
    };
  }
  const sheet = {
    getMaxColumns: () => 26, getLastRow: () => data.length,
    getRange: range,
    appendRow: (row: string[]) => { assert.equal(state.locked, true); data.push(row); },
  };
  const context = createContext({
    PropertiesService: { getScriptProperties: () => ({ getProperty: (key: string) => properties.get(key), setProperty: (key: string, value: string) => properties.set(key, value) }) },
    SpreadsheetApp: {
      openById: () => ({ getSheetByName: () => sheet }),
      flush: () => { if (state.failFlush) throw Error('mock failed to flush'); },
    },
    LockService: {
      getScriptLock: () => ({
        waitLock: () => { state.locked = true; },
        tryLock: () => { state.locked = state.canLock; return state.locked; },
        releaseLock: () => { state.locked = false; },
      }),
    },
    CacheService: { getScriptCache: () => ({ get: (key: string) => cache.get(key), put: (key: string, value: string) => cache.set(key, value) }) },
    Utilities: {
      getUuid: () => 'workspace-test-token',
      computeHmacSha256Signature: (value: string, key: string) => Array.from(createHmac('sha256', key).update(value).digest()),
      formatDate: () => new Date().toISOString().replace('Z', '+05:30'),
    },
    HtmlService: { XFrameOptionsMode: { ALLOWALL: 'allow' }, createHtmlOutput: (html: string) => ({ html, setXFrameOptionsMode() { return this; } }) },
    console: { warn: () => undefined },
  });
  runInContext(implementation, context);
  context.setupLeads();
  return {
    data, properties, state, context,
    send(fields: Record<string, string> = {}) {
      return context.doPost({ parameter: { ...request, ...fields }, postData: { length: 950 } }).html as string;
    },
  };
}

test('Apps Script writes one consented lead and confirms idempotent retries', () => {
  const { data, send, context, state } = simulate();
  assert.match(send(), /"ok":true/);
  assert.match(send(), /"ok":true/);
  assert.match(send({ submissionId: '9450da68-a259-40ab-9c16-58718ed2027c' }), /"ok":false/);
  context.setupLeads();
  assert.equal(data.length, 2);
  assert.equal(data[1].length, 19);
  assert.match(data[1][0], /^PR-[0-9A-F]{32}$/);
  assert.match(data[1][1], /\+05:30$/);
  assert.equal(data[1][3], "'+919876543210");
  assert.equal(data[1][5], 'Yes');
  assert.equal(data[1][8], 'Hindi');
  assert.equal(data[1][10], 'campaign');
  assert.equal(data[1][13], '');
  assert.equal(data[1][15], 'New');
  assert.equal(state.locked, false);
});

test('Apps Script refuses invalid, unconsented and unconfirmed submissions', () => {
  const { send, properties, data, state, context } = simulate();
  assert.match(send({ website: 'bot' }), /"ok":false/);
  assert.match(send({ consent: 'false' }), /"ok":false/);
  assert.match(send({ email: 'invalid@example' }), /"ok":false/);
  assert.match(send({ fullName: '--' }), /"ok":false/);
  assert.doesNotMatch(send({ replyOrigin: 'https://another.example' }), /postMessage/);
  assert.match(send({ landingPage: siteOrigin + '/wrong/' }), /"ok":false/);
  assert.equal(data.length, 1);
  assert.equal(context.safeCell_(' =SUM()'), "' =SUM()");
  assert.equal(context.safeCell_('Name'), 'Name');
  state.canLock = false;
  assert.match(send(), /"ok":false/);
  assert.equal(data.length, 1);
  state.canLock = true;
  state.failFlush = true;
  assert.match(send(), /"ok":false/);
  assert.equal(state.locked, false);
  properties.set('COLLECTION_APPROVED', 'false');
  assert.match(send(), /"ok":false/);
});
