import test from 'node:test';
import assert from 'node:assert/strict';
import { getHttpsUrl, getSanityPdfUrl } from './safeUrls.js';

test('getHttpsUrl accepts HTTPS URLs and rejects unsafe schemes or credentials', () => {
  assert.equal(getHttpsUrl('https://example.com/path'), 'https://example.com/path');
  assert.equal(getHttpsUrl('http://example.com'), null);
  assert.equal(getHttpsUrl('javascript:alert(1)'), null);
  assert.equal(getHttpsUrl('https://user:pass@example.com'), null);
  assert.equal(getHttpsUrl('not a URL'), null);
});

test('getSanityPdfUrl only accepts PDFs hosted by Sanity', () => {
  assert.equal(
    getSanityPdfUrl('https://cdn.sanity.io/files/project/production/event.pdf'),
    'https://cdn.sanity.io/files/project/production/event.pdf'
  );
  assert.equal(
    getSanityPdfUrl('https://example.com/files/event.pdf'),
    null
  );
  assert.equal(
    getSanityPdfUrl('https://cdn.sanity.io/files/project/production/event.jpg'),
    null
  );
});
