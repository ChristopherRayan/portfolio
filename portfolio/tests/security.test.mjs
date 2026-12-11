import test from 'node:test';
import assert from 'node:assert/strict';
import { rateLimit } from '../src/lib/rateLimit.ts';
import { sanitizeArticle } from '../src/lib/sanitize.ts';
import { contactSchema } from '../src/lib/validations.ts';

test('article HTML keeps formatting but removes executable content and unsafe links', () => {
  const html = sanitizeArticle('<h2>Hello</h2><p>Content</p><script>alert(1)</script><img src="/photo.png" onerror="alert(1)"><a href="javascript:alert(1)">link</a><iframe src="https://example.com"></iframe>');
  assert.match(html, /<h2>Hello<\/h2>/);
  assert.match(html, /src="\/photo.png"/);
  assert.doesNotMatch(html, /<script|onerror|javascript:|<iframe/);
});

test('rate limits are scoped per route and per visitor', async () => {
  const headers = new Headers({ 'x-forwarded-for': '192.0.2.5, 10.0.0.1' });
  const other = { headers, nextUrl: { pathname: '/api/other' } };
  const contact = { headers, nextUrl: { pathname: '/api/contact' } };
  assert.equal((await rateLimit(other, 1)).success, true);
  assert.equal((await rateLimit(other, 1)).success, false);
  assert.equal((await rateLimit(contact, 1)).success, true);
  assert.equal((await rateLimit(contact, 1)).success, false);
});

test('contact messages require every field and a meaningful message', () => {
  const base = { name: 'Test', email: 'test@example.com', subject: 'Test', message: 'A valid message for testing.' };
  assert.equal(contactSchema.safeParse(base).success, true);
  assert.equal(contactSchema.safeParse({ ...base, email: 'not-an-email' }).success, false);
  assert.equal(contactSchema.safeParse({ ...base, message: 'short' }).success, false);
  assert.equal(contactSchema.safeParse({ ...base, name: '   ' }).success, false);
});
