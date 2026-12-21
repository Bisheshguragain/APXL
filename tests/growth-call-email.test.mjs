import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GROWTH_CALL_EMAIL_URL,
  US_GROWTH_CALL_EMAIL_URL,
  getUSPackageEmailHref,
} from '../src/lib/growth-call-email.ts';

const packages = ['Essential', 'Growth', 'Partner', 'Founding offer'];
const requiredFields = [
  'Name:',
  'Company/firm name:',
  'Website:',
  'Industry:',
  'Main growth goal:',
  'Current marketing/lead challenge:',
  'Preferred call dates/times:',
  'Time zone:',
  'Anything else:',
];

function decodeHref(href) {
  const url = new URL(href);
  assert.equal(url.protocol, 'mailto:');
  assert.deepEqual([...url.searchParams.keys()], ['subject', 'body']);
  return {
    recipient: url.pathname,
    subject: url.searchParams.get('subject'),
    body: url.searchParams.get('body'),
  };
}

function assertDraftFields(body, locationField, greeting) {
  const lines = body.split('\r\n');
  assert.equal(lines[0], greeting);
  assert.ok(body.includes('growth call'));
  for (const field of [...requiredFields, locationField]) {
    assert.equal(lines.filter((line) => line.startsWith(field)).length, 1, field);
  }
  assert.match(body, /Name: \[Your name\]/);
  assert.match(body, /Website: \[Your website\]/);
  assert.equal(lines.at(-2), 'Thank you,');
  assert.equal(lines.at(-1), '[Your name]');
  assert.ok(!/<\/?(?:html|body|p|br)\b/i.test(body), 'Draft must be plain text');
}

test('main growth call draft has the team recipient, exact subject and required fields', () => {
  const { recipient, subject, body } = decodeHref(GROWTH_CALL_EMAIL_URL);
  assert.equal(recipient, 'hello@apxl.co.uk');
  assert.equal(subject, 'Growth call enquiry | APXL');
  assertDraftFields(body, 'Business location:', 'Hello APXL team,');
  assert.ok(!body.includes('Package under consideration:'));
});

test('general US draft goes only to Sara and includes the package options and US state', () => {
  const { recipient, subject, body } = decodeHref(US_GROWTH_CALL_EMAIL_URL);
  assert.equal(recipient, 'sara@apxl.co.uk');
  assert.equal(subject, 'US growth call enquiry | APXL');
  assertDraftFields(body, 'Business location (US state):', 'Hello Sara,');
  assert.ok(body.includes('Package under consideration: Essential / Growth / Partner / Not sure\r\n'));
});

for (const packageName of packages) {
  test(`${packageName} package draft has a package-specific subject/body and routes only to Sara`, () => {
    const href = getUSPackageEmailHref(packageName);
    const { recipient, subject, body } = decodeHref(href);
    assert.equal(recipient, 'sara@apxl.co.uk');
    assert.equal(subject, `US growth call enquiry | APXL | ${packageName}`);
    assertDraftFields(body, 'Business location (US state):', 'Hello Sara,');
    const packageLines = body.split('\r\n').filter((line) => line.startsWith('Package under consideration:'));
    assert.deepEqual(packageLines, [`Package under consideration: ${packageName}`]);
    assert.ok(!href.includes('hello@apxl.co.uk'));
  });
}

const allDrafts = [
  ['main', GROWTH_CALL_EMAIL_URL],
  ['general US', US_GROWTH_CALL_EMAIL_URL],
  ...packages.map((packageName) => [packageName, getUSPackageEmailHref(packageName)]),
];

test('every subject and body round-trips through encodeURIComponent without extra parameters', () => {
  for (const [name, href] of allDrafts) {
    const { recipient, subject, body } = decodeHref(href);
    assert.equal(
      href,
      `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      name,
    );
    assert.equal(decodeURIComponent(href.split('?subject=')[1].split('&body=')[0]), subject, name);
    assert.equal(decodeURIComponent(href.split('&body=')[1]), body, name);
  }
});

test('every body uses only CRLF line breaks', () => {
  for (const [name, href] of allDrafts) {
    const { body } = decodeHref(href);
    assert.ok(body.includes('\r\n'), name);
    assert.ok(!/[\r\n]/.test(body.replaceAll('\r\n', '')), name);
    assert.ok(href.includes('%0D%0A'), name);
    assert.ok(!/[\r\n]/.test(href), name);
  }
});

test('every URL remains comfortably below 2000 characters', () => {
  for (const [name, href] of allDrafts) {
    assert.ok(href.length < 1800, `${name}: ${href.length} characters`);
  }
});

test('special characters in subjects and draft fields are percent-encoded, not form-encoded', () => {
  for (const [name, href] of allDrafts) {
    assert.ok(href.includes('%20'), name);
    assert.ok(href.includes('%7C'), name);
    assert.ok(href.includes('Company%2Ffirm%20name%3A'), name);
    assert.ok(href.includes('%5BYour%20name%5D'), name);
    assert.ok(!/[ |\[\]\r\n]/.test(href), name);
    assert.ok(!href.includes('+'), name);
    assert.equal((href.match(/&/g) ?? []).length, 1, name);
  }
  assert.ok(getUSPackageEmailHref('Founding offer').includes('Founding%20offer'));
  assert.ok(US_GROWTH_CALL_EMAIL_URL.includes('Essential%20%2F%20Growth%20%2F%20Partner%20%2F%20Not%20sure'));
});

test('the founding offer is only an enquiry and does not promise a place or payment', () => {
  const { subject, body } = decodeHref(getUSPackageEmailHref('Founding offer'));
  assert.ok(subject.includes('enquiry'));
  assert.ok(body.includes("I'd like to enquire about the Founding offer and arrange a growth call."));
  assert.ok(body.includes('Please let me know the details and availability.'));
  assert.ok(!/\b(?:confirmed|guaranteed|reserved|secured|payment|paid|checkout|purchase)\b/i.test(body));
});
