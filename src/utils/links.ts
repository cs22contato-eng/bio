export const OFFICIAL_LOGO_PATH =
  '/assets/aistudio/WhatsApp_Image_2026-11-20_at_23.47.17_7b9a96a4.jpeg';

export const MARKETING_DOMAIN_URL = 'https://marketing.cs22.com.br';
export const SOFT_DOMAIN_URL = 'https://soft.cs22.com.br';

export interface BusinessUnit {
  id: 'marketing' | 'desenvolvimento-gestao';
  title: string;
  unitSubtitle: string;
  eyebrowLabel: string;
  description: string;
  ctaLabel: string;
  href: string;
  accentTone: 'copper' | 'slate';
}

export const BRAND_IDENTITY = {
  name: 'CS22',
  tagline: 'Tecnologia que move negócios.',
  complement:
    'Conheça nossas soluções em marketing, desenvolvimento digital e gestão empresarial.',
  footerSummary: 'CS22 — Tecnologia que move negócios.',
  footerDivisions: 'Marketing | Desenvolvimento e Gestão | Tecnologia',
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
    id: 'marketing',
    title: 'CS22 Marketing',
    unitSubtitle: 'Marketing',
    eyebrowLabel: 'CS22 · Marketing',
    description:
      'Marketing, fotografia automotiva e produção audiovisual para fortalecer sua presença digital e valorizar seus produtos.',
    ctaLabel: 'ACESSAR CS22 MARKETING',
    href: MARKETING_DOMAIN_URL,
    accentTone: 'copper',
  },
  {
    id: 'desenvolvimento-gestao',
    title: 'Desenvolvimento e Gestão',
    unitSubtitle: 'Desenvolvimento e Gestão',
    eyebrowLabel: 'CS22 · Soluções Digitais',
    description:
      'Sites profissionais, aplicativos, Micro SaaS e plataformas de gestão sob medida para automatizar processos e escalar negócios.',
    ctaLabel: 'ACESSAR DESENVOLVIMENTO E GESTÃO',
    href: SOFT_DOMAIN_URL,
    accentTone: 'slate',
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
