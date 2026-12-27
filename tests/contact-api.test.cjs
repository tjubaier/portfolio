const test = require('node:test');
const assert = require('node:assert/strict');
const handler = require('../api/contact');

async function request(body, overrides = {}) {
  const req = {
    method: 'POST',
    headers: { host: 'portfolio.test', origin: 'https://portfolio.test', 'content-type': 'application/json' },
    body,
    ...overrides
  };
  const res = {
    headers: {},
    setHeader(key, value) { this.headers[key] = value; },
    end(value) { this.body = JSON.parse(value); }
  };
  await handler(req, res);
  return res;
}

const valid = { name: 'Jane Smith', email: 'jane@example.com', message: 'I would like to discuss a role.', website: '' };

test('rejects invalid input and cross-origin requests', async () => {
  assert.equal((await request({ ...valid, email: 'invalid' })).statusCode, 400);
  assert.equal((await request({ ...valid, website: 'spam' })).statusCode, 400);
  assert.equal((await request(valid, { method: 'GET' })).statusCode, 405);
  assert.equal((await request(valid, { headers: { host: 'portfolio.test', origin: 'https://other.test' } })).statusCode, 403);
});

test('reports missing delivery configuration', async () => {
  const previous = process.env.RESEND_API_KEY;
  delete process.env.RESEND_API_KEY;
  try {
    assert.equal((await request(valid)).statusCode, 503);
  } finally {
    if (previous !== undefined) process.env.RESEND_API_KEY = previous;
  }
});

test('sends only to the configured recipient with visitor as reply-to', async () => {
  const keys = ['RESEND_API_KEY', 'CONTACT_FROM', 'CONTACT_TO'];
  const previous = keys.map(key => process.env[key]);
  const originalFetch = global.fetch;
  process.env.RESEND_API_KEY = 'test-key';
  process.env.CONTACT_FROM = 'portfolio@example.com';
  process.env.CONTACT_TO = 'owner@example.com';
  let payload;
  global.fetch = async (url, options) => {
    assert.equal(url, 'https://api.resend.com/emails');
    payload = JSON.parse(options.body);
    return { ok: true };
  };
  try {
    assert.equal((await request({ ...valid, to: 'other@example.com' })).statusCode, 200);
    assert.deepEqual(payload.to, ['owner@example.com']);
    assert.equal(payload.reply_to, valid.email);
    assert.match(payload.text, /I would like to discuss a role/);
  } finally {
    global.fetch = originalFetch;
    keys.forEach((key, index) => {
      if (previous[index] === undefined) delete process.env[key];
      else process.env[key] = previous[index];
    });
  }
});
