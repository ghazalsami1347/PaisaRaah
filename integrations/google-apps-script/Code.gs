const HEADERS = [
  'Lead ID', 'Created At', 'Full Name', 'Mobile Number', 'Email',
  'Contact Consent', 'Consent Timestamp', 'Consent Version', 'Language',
  'Landing Page', 'UTM Source', 'UTM Medium', 'UTM Campaign', 'UTM Content', 'UTM Term',
  'Status', 'Assigned Agent', 'Callback Date', 'Notes',
];
const CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const CONSENT_VERSION = '2026-12-05-v2';
const CELL_TIMEZONE = 'Asia/Kolkata';
const DUPLICATE_WINDOW = 24 * 60 * 60 * 1000;

function setupLeads() {
  const properties = PropertiesService.getScriptProperties();
  const spreadsheet = SpreadsheetApp.openById(properties.getProperty('SPREADSHEET_ID'));
  const tab = properties.getProperty('LEADS_TAB') || 'Leads';
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = spreadsheet.getSheetByName(tab) || spreadsheet.insertSheet(tab);
    if (sheet.getLastRow() === 0) {
      if (sheet.getMaxColumns() < HEADERS.length) {
        sheet.insertColumnsAfter(sheet.getMaxColumns(), HEADERS.length - sheet.getMaxColumns());
      }
      sheet.getRange('D:D').setNumberFormat('@');
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    } else {
      assertHeaders_(sheet);
    }
    if (!properties.getProperty('LEAD_ID_SECRET')) {
      properties.setProperty('LEAD_ID_SECRET', Utilities.getUuid() + Utilities.getUuid());
    }
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return HtmlService.createHtmlOutput('<!doctype html><html lang="en"><title>PaisaRaah enquiry</title><main><h1>PaisaRaah enquiry</h1><p>Use the enquiry form on the PaisaRaah website.</p></main></html>');
}

function doPost(event) {
  const properties = PropertiesService.getScriptProperties();
  const origin = properties.getProperty('SITE_ORIGIN') || '';
  const base = properties.getProperty('SITE_BASE_PATH') || '/';
  const request = event && event.parameter || {};
  const nonce = request.nonce || '';
  const submissionId = request.submissionId || '';
  const goodId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(submissionId);
  const validOrigin = /^https:\/\/[a-z\d.-]+(?::\d+)?$/i.test(origin) && request.replyOrigin === origin;
  const validBase = /^\/(?:[\w.~%-]+\/)*$/.test(base);
  const validNonce = /^[0-9a-f]{48}$/.test(nonce);
  const lang = request.language === 'hi' ? 'hi' : 'en';
  const canReply = validOrigin && validBase && validNonce && goodId;
  const respond = ok => receipt_(ok, canReply ? origin : '', validBase ? base : '/', canReply ? nonce : '', canReply ? submissionId : '', lang);
  if (!canReply || properties.getProperty('COLLECTION_APPROVED') !== 'true') return respond(false);
  if (!event.postData || event.postData.length > 8192 || request.website || !goodId) return respond(false);

  const name = String(request.fullName || '').trim();
  const mobile = normalizeMobile_(request.mobile);
  const email = String(request.email || '').trim();
  if (name.length < 2 || name.length > 100 || !/\p{L}/u.test(name) || !/^(?:[\p{L}\p{M}\p{Zs}.'’-]|\u200c|\u200d)+$/u.test(name) ||
      !mobile || email.length > 254 || (email && !validEmail_(email)) ||
      request.consent !== 'true' || request.consentVersion !== CONSENT_VERSION ||
      !['en', 'hi'].includes(request.language)) return respond(false);
  const sourcePage = origin + base + (lang === 'hi' ? 'hi/' : '');
  if (request.landingPage !== sourcePage && request.landingPage !== sourcePage + 'index.html') return respond(false);

  const lock = LockService.getScriptLock();
  let held = false;
  try {
    held = lock.tryLock(5500);
    if (!held) return respond(false);
    const cache = CacheService.getScriptCache();
    if (!submissionBudget_(cache)) return respond(false);
    const secret = properties.getProperty('LEAD_ID_SECRET');
    if (!secret) return respond(false);
    const sheet = SpreadsheetApp.openById(properties.getProperty('SPREADSHEET_ID'))
      .getSheetByName(properties.getProperty('LEADS_TAB') || 'Leads');
    assertHeaders_(sheet);

    const digest = Utilities.computeHmacSha256Signature(submissionId.toLowerCase(), secret);
    const id = 'PR-' + digest.slice(0, 16).map(byte => (byte & 255).toString(16).padStart(2, '0')).join('').toUpperCase();
    const [existingId] = findMatches_(sheet, 1, id);
    if (existingId) {
      return respond(sheet.getRange(existingId.getRow(), 4).getDisplayValue().replace(/^'/, '') === mobile);
    }
    const now = new Date();
    const recent = findMatches_(sheet, 4, mobile).some(match => {
      const created = sheet.getRange(match.getRow(), 2).getValue();
      const parsed = created instanceof Date ? created.getTime() : Date.parse(created);
      return !Number.isFinite(parsed) || now.getTime() - parsed < DUPLICATE_WINDOW;
    });
    if (recent) return respond(false);

    const stamp = Utilities.formatDate(now, CELL_TIMEZONE, "yyyy-MM-dd'T'HH:mm:ssXXX");
    sheet.appendRow([
      id, "'" + stamp, safeCell_(name), "'" + mobile, safeCell_(email),
      'Yes', "'" + stamp, CONSENT_VERSION, lang === 'hi' ? 'Hindi' : 'English',
      sourcePage, ...CAMPAIGN_KEYS.map(key => campaign_(request[key])),
      'New', '', '', '',
    ]);
    SpreadsheetApp.flush();
    if (!findMatches_(sheet, 1, id).length) return respond(false);
    return respond(true);
  } catch {
    console.warn('PaisaRaah enquiry write or verification failed.');
    return respond(false);
  } finally {
    if (held) lock.releaseLock();
  }
}

function validEmail_(value) {
  return /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/.test(value);
}

function normalizeMobile_(value) {
  const input = String(value || '').trim();
  if (!/^[+\d\s()-]+$/.test(input)) return '';
  const number = input.replace(/[\s()-]/g, '').replace(/^\+91|^91(?=\d{10}$)|^0(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(number) ? '+91' + number : '';
}

function safeCell_(value) {
  return /^[\s\u200b\ufeff]*[=+@-]|^[\t\r\n]/.test(value) ? "'" + value : value;
}

function campaign_(value) {
  const text = String(value || '').trim();
  return /^[\p{L}\p{N}][\p{L}\p{N} ._~%+-]{0,119}$/u.test(text) && !/\d{10}/.test(text) ? safeCell_(text) : '';
}

function assertHeaders_(sheet) {
  if (!sheet || sheet.getMaxColumns() < HEADERS.length) throw new Error('Lead sheet is missing.');
  const actual = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  if (HEADERS.some((header, index) => actual[index] !== header)) {
    throw new Error('Lead sheet headers do not match.');
  }
}

function findMatches_(sheet, column, value) {
  const rows = sheet.getLastRow() - 1;
  if (rows <= 0) return [];
  return sheet.getRange(2, column, rows, 1).createTextFinder(value)
    .matchEntireCell(true).matchCase(true).useRegularExpression(false).findAll();
}

function submissionBudget_(cache) {
  // Best effort. Public callers share the same budget and Apps Script has no trusted request IP.
  const now = Date.now();
  const bucket = 'submission-minute-' + Math.floor(now / 60000);
  const used = Number(cache.get(bucket) || '0');
  if (used >= 35) return false;
  cache.put(bucket, String(used + 1), 90);
  return true;
}

function receipt_(ok, origin, base, nonce, submissionId, lang) {
  const title = lang === 'hi' ? (ok ? 'आपकी पूछताछ दर्ज हुई।' : 'पूछताछ की पुष्टि नहीं हुई।')
    : (ok ? 'Your enquiry has been recorded.' : 'We couldn’t confirm your enquiry.');
  const back = lang === 'hi' ? 'PaisaRaah पर लौटें' : 'Return to PaisaRaah';
  const data = JSON.stringify({ type: 'paisaraah-receipt', ok, nonce, submissionId });
  const relay = origin ? '<script>window.top.postMessage(' + data + ',' + JSON.stringify(origin) + ');</script>' : '';
  const link = origin ? '<p><a href="' + origin + base + (lang === 'hi' ? 'hi/' : '') + '#enquiry" target="_top">' + back + '</a></p>' : '';
  return HtmlService.createHtmlOutput('<!doctype html><html lang="' + lang + '"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + title +
    '</title><main><h1>' + title + '</h1>' + link + '</main>' + relay + '</html>')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
