export const OFFICIAL_LOGO_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-11-20_at_23.47.17_7b9a96a4.jpeg';

export const PRIMARY_DOMAIN_URL = 'https://soft.cs22.com.br';

export interface BusinessUnit {
  id: 'solucoes';
  title: string;
  unitSubtitle: string;
  eyebrowLabel: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export const BRAND_IDENTITY = {
  name: 'CS22',
  tagline: 'Tecnologia que move negócios.',
  complement:
    'Soluções integradas em desenvolvimento digital, tecnologia e marketing para acelerar empresas.',
  footerSummary: 'CS22 — Tecnologia que move negócios.',
  footerDivisions: 'Soluções Digitais | Marketing | Tecnologia',
} as const;

export const WHATSAPP_CONTACT = {
  label: 'FALE COM A CS22',
  subtitle: 'Atendimento direto pelo WhatsApp',
  baseUrl: 'https://wa.me/5518991621455',
  defaultMessage:
    'Olá! Acessei a página da CS22 e gostaria de conhecer melhor as soluções da empresa.',
} as const;

export const BUSINESS_UNITS: readonly BusinessUnit[] = [
  {
    id: 'solucoes',
    title: 'Soluções Digitais e Marketing',
    unitSubtitle: 'CS22 Digital',
    eyebrowLabel: 'CS22 · Desenvolvimento & Estratégia',
    description:
      'Sites profissionais, aplicativos, Micro SaaS, marketing estratégico e produção audiovisual para fortalecer sua marca e escalar seu negócio.',
    ctaLabel: 'ACESSAR SOLUÇÕES CS22',
    href: PRIMARY_DOMAIN_URL,
  },
] as const;

export function buildWhatsAppUrl(
  baseUrl: string = WHATSAPP_CONTACT.baseUrl,
  message: string = WHATSAPP_CONTACT.defaultMessage,
): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const trimmedMessage = message.trim();
  if (!trimmedMessage) {
    return cleanBase;
  }
  return `${cleanBase}?text=${encodeURIComponent(trimmedMessage)}`;
}

export function isValidDestinationUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
