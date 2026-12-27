// Vercel serverless handler, also used by the local development server.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY = 16000;
const attempts = new Map();

function reply(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body !== undefined) {
    const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    if (Buffer.byteLength(raw) > MAX_BODY) throw new Error('too large');
    return JSON.parse(raw);
  }
  let raw = '';
  for await (const chunk of req) {
    raw += chunk.toString();
    if (Buffer.byteLength(raw) > MAX_BODY) throw new Error('too large');
  }
  return JSON.parse(raw);
}

function validate(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const { name, email, message, website = '' } = body;
  if (![name, email, message, website].every(value => typeof value === 'string')) return null;
  const clean = { name: name.trim(), email: email.trim(), message: message.trim(), website: website.trim() };
  if (!clean.name || clean.name.length > 100 || /[\r\n]/.test(clean.name) ||
      !EMAIL.test(clean.email) || clean.email.length > 254 ||
      clean.message.length < 10 || clean.message.length > 4000) return null;
  return clean;
}

function limited(req) {
  // Best-effort protection per running instance. Add a shared rate limiter for production traffic.
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'local').split(',')[0].trim();
  const now = Date.now();
  for (const [key, entry] of attempts) if (entry.until <= now) attempts.delete(key);
  const entry = attempts.get(ip) || { count: 0, until: now + 10 * 60 * 1000 };
  entry.count += 1;
  if (attempts.size < 10000 || attempts.has(ip)) attempts.set(ip, entry);
  return entry.count > 10;
}

async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(res, 405, { error: 'Method not allowed.' });
  }
  const origin = req.headers.origin;
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.host) return reply(res, 403, { error: 'Invalid origin.' });
    } catch {
      return reply(res, 403, { error: 'Invalid origin.' });
    }
  }
  if (!String(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) {
    return reply(res, 415, { error: 'JSON is required.' });
  }
  if (Number(req.headers['content-length']) > MAX_BODY) return reply(res, 413, { error: 'Message is too large.' });
  let body;
  try { body = await readBody(req); } catch { return reply(res, 400, { error: 'Invalid message.' }); }
  const clean = validate(body);
  if (!clean) return reply(res, 400, { error: 'Please check your name, email and message.' });
  if (clean.website) return reply(res, 400, { error: 'Invalid message.' });
  if (limited(req)) {
    res.setHeader('Retry-After', '600');
    return reply(res, 429, { error: 'Too many messages. Please try again later.' });
  }
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
    return reply(res, 503, { error: 'Message delivery is not configured yet.' });
  }
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: clean.email,
        subject: 'Portfolio message from ' + clean.name,
        text: `Name: ${clean.name}\nEmail: ${clean.email}\n\n${clean.message}`
      }),
      signal: AbortSignal.timeout(10000)
    });
    if (!result.ok) return reply(res, 502, { error: 'Message delivery failed. Please try again.' });
    return reply(res, 200, { ok: true });
  } catch {
    return reply(res, 502, { error: 'Message delivery failed. Please try again.' });
  }
}

module.exports = handler;
module.exports.validate = validate;
