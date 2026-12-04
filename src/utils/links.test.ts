import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_IDENTITY,
  BUSINESS_UNITS,
  OFFICIAL_LOGO_PATH,
  PRIMARY_DOMAIN_URL,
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

test('brand identity strings reflect Soluções Digitais e Marketing', () => {
  assert.equal(BRAND_IDENTITY.name, 'CS22');
  assert.equal(BRAND_IDENTITY.tagline, 'Tecnologia que move negócios.');
  assert.equal(
    BRAND_IDENTITY.footerDivisions,
    'Soluções Digitais | Marketing | Tecnologia',
  );
});

test('single business card points to soft.cs22.com.br with exact title', () => {
  assert.equal(BUSINESS_UNITS.length, 1);

  const [solucoes] = BUSINESS_UNITS;
  assert.equal(solucoes.title, 'Soluções Digitais e Marketing');
  assert.equal(solucoes.href, PRIMARY_DOMAIN_URL);
  assert.equal(solucoes.href, 'https://soft.cs22.com.br');
  assert.equal(isValidDestinationUrl(solucoes.href), true);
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
