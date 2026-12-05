import type { Lead } from './model';

function allowedOrigin(origin: string) {
  return origin === 'https://script.google.com' || /^https:\/\/[a-z\d-]+-script\.googleusercontent\.com$/i.test(origin);
}

function fromFrame(source: MessageEventSource | null, target: Window | null) {
  if (!source || !target || !('parent' in source)) return false;
  let frame: Window = source;
  for (let depth = 0; depth < 8; depth++) {
    if (frame === target) return true;
    if (frame.parent === frame) break;
    frame = frame.parent;
  }
  return false;
}

export async function submitMock() {
  await new Promise(resolve => setTimeout(resolve, 550));
  return { ok: true, mock: true };
}

// Use a browser form POST. Only an authenticated-origin receipt for this attempt can settle it.
export function submitToAppsScript(endpoint: string, lead: Lead): Promise<{ ok: boolean; mock: boolean }> {
  return new Promise(resolve => {
    const nonce = Array.from(crypto.getRandomValues(new Uint8Array(24)), value => value.toString(16).padStart(2, '0')).join('');
    const frame = document.createElement('iframe');
    frame.name = 'paisaraah_' + nonce;
    frame.hidden = true;
    frame.title = 'Enquiry confirmation';
    const form = document.createElement('form');
    form.hidden = true;
    form.method = 'POST';
    form.action = endpoint;
    form.target = frame.name;
    const fields = { ...lead, nonce, replyOrigin: location.origin };
    for (const [key, value] of Object.entries(fields)) {
      const field = document.createElement('input');
      field.type = 'hidden';
      field.name = key;
      field.value = String(value);
      form.append(field);
    }

    function received(event: MessageEvent) {
      if (!allowedOrigin(event.origin) || !fromFrame(event.source, frame.contentWindow)) return;
      const receipt = event.data;
      if (receipt?.type !== 'paisaraah-receipt' || receipt.nonce !== nonce ||
          receipt.submissionId !== lead.submissionId || typeof receipt.ok !== 'boolean') return;
      finish(receipt.ok);
    }
    function finish(ok: boolean) {
      clearTimeout(timeout);
      window.removeEventListener('message', received);
      frame.remove();
      form.remove();
      resolve({ ok, mock: false });
    }
    const timeout = window.setTimeout(() => finish(false), 20000);
    window.addEventListener('message', received);
    document.body.append(frame, form);
    try {
      form.submit();
      form.remove();
    } catch {
      finish(false);
    }
  });
}
