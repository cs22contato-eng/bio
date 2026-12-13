import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_IDENTITY,
  BUSINESS_UNITS,
  MARKETING_DOMAIN_URL,
  OFFICIAL_LOGO_PATH,
  SOFT_DOMAIN_URL,
  WHATSAPP_CONTACT,
  buildWhatsAppUrl,
  isValidDestinationUrl,
} from './links';

test('official logo path points to project asset', () => {
  assert.equal(
    OFFICIAL_LOGO_PATH,
    '/assets/aistudio/WhatsApp_Image_2026-11-20_at_23.47.17_7b9a96a4.jpeg',
  );
});

test('brand identity strings reflect Marketing and Desenvolvimento e Gestão', () => {
  assert.equal(BRAND_IDENTITY.name, 'CS22');
  assert.equal(BRAND_IDENTITY.tagline, 'Tecnologia que move negócios.');
  assert.equal(
    BRAND_IDENTITY.footerDivisions,
    'Marketing | Desenvolvimento e Gestão | Tecnologia',
  );
});

test('two business cards point to marketing.cs22.com.br and soft.cs22.com.br with balanced copy', () => {
  assert.equal(BUSINESS_UNITS.length, 2);

  const [marketing, devGestao] = BUSINESS_UNITS;
  assert.equal(marketing.title, 'CS22 Marketing');
  assert.equal(marketing.href, MARKETING_DOMAIN_URL);
  assert.equal(marketing.href, 'https://marketing.cs22.com.br');
  assert.equal(isValidDestinationUrl(marketing.href), true);

  assert.equal(devGestao.title, 'Desenvolvimento e Gestão');
  assert.equal(devGestao.href, SOFT_DOMAIN_URL);
  assert.equal(devGestao.href, 'https://soft.cs22.com.br');
  assert.equal(isValidDestinationUrl(devGestao.href), true);

  const lengthDelta = Math.abs(
    marketing.description.length - devGestao.description.length,
  );
  assert.equal(lengthDelta <= 25, true);
});

test('WhatsApp contact hides raw phone number from visible copy and builds valid URL', () => {
  assert.equal('displayPhone' in WHATSAPP_CONTACT, false);
  assert.equal(WHATSAPP_CONTACT.label, 'FALE COM A CS22');
  assert.equal(WHATSAPP_CONTACT.subtitle.includes('99162'), false);

  const url = buildWhatsAppUrl();
  assert.equal(url.startsWith('https://wa.me/5518991621455?text='), true);
  assert.equal(isValidDestinationUrl(url), true);

  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('text'), WHATSAPP_CONTACT.defaultMessage);
});

test('WhatsApp URL builder returns clean base URL when message is blank', () => {
  assert.equal(
    buildWhatsAppUrl('https://wa.me/5518991621455/', '   '),
    'https://wa.me/5518991621455',
  );
});
