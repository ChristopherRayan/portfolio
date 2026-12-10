import test from 'node:test';
import assert from 'node:assert/strict';
import { detectUploadType, MAX_UPLOAD_BYTES, readUploadForm } from '../src/lib/uploads.ts';
import { rateLimit } from '../src/lib/rateLimit.ts';
import { sanitizeArticle } from '../src/lib/sanitize.ts';
import { contactSchema } from '../src/lib/validations.ts';

test('article HTML keeps formatting but removes executable content and unsafe links', () => {
  const html = sanitizeArticle('<h2>Hello</h2><p>Content</p><script>alert(1)</script><img src="/photo.png" onerror="alert(1)"><a href="javascript:alert(1)">link</a><iframe src="https://example.com"></iframe>');
  assert.match(html, /<h2>Hello<\/h2>/);
  assert.match(html, /src="\/photo.png"/);
  assert.doesNotMatch(html, /<script|onerror|javascript:|<iframe/);
});

test('uploads identify real content, rejecting disguised executable files', () => {
  assert.equal(detectUploadType(Buffer.from('<svg onload="alert(1)">')), null);
  assert.equal(detectUploadType(Buffer.from('MZ-executable')), null);
  assert.equal(detectUploadType(Buffer.from('%PDF-1.7')).ext, 'pdf');
  assert.equal(detectUploadType(Uint8Array.of(0xff, 0xd8, 0xff)).mime, 'image/jpeg');
  assert.equal(detectUploadType(Uint8Array.of(0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a)).ext, 'png');
});

test('upload body cap applies even without a trusted Content-Length', async () => {
  const request = new Request('http://localhost/upload', {
    method: 'POST', headers: { 'content-type': 'multipart/form-data; boundary=test' },
    body: new Uint8Array(MAX_UPLOAD_BYTES + 64 * 1024 + 1),
  });
  assert.equal(await readUploadForm(request), null);
});

test('route rate limits do not let analytics consume the contact allowance', async () => {
  const headers = new Headers({ 'x-forwarded-for': '192.0.2.5, 10.0.0.1' });
  const analytics = { headers, nextUrl: { pathname: '/api/analytics' } };
  const contact = { headers, nextUrl: { pathname: '/api/contact' } };
  assert.equal((await rateLimit(analytics, 1)).success, true);
  assert.equal((await rateLimit(analytics, 1)).success, false);
  assert.equal((await rateLimit(contact, 1)).success, true);
  assert.equal((await rateLimit(contact, 1)).success, false);
});

test('contact messages reject public, arbitrary, and excess attachment URLs', () => {
  const base = { name: 'Test', email: 'test@example.com', subject: 'Test', message: 'A valid message for testing.' };
  const attachment = { url: '/api/attachments/12345678-1234-1234-1234-123456789abc.pdf', name: 'brief.pdf' };
  assert.equal(contactSchema.safeParse({ ...base, attachments: [attachment] }).success, true);
  assert.equal(contactSchema.safeParse({ ...base, attachments: [{ ...attachment, url: 'https://other-site.example/file.pdf' }] }).success, false);
  assert.equal(contactSchema.safeParse({ ...base, attachments: Array(6).fill(attachment) }).success, false);
});
