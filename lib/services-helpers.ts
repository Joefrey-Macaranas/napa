import { CLINICAL_SERVICES, type ClinicalService } from './site-data';

const SERVICE_SLUG_ALIASES: Record<string, string> = {
  'mental-health': 'mental-health-unit',
  'mental-health-services': 'mental-health-unit',
  'social-support': 'social-services-support',
  'infusion-therapy': 'iv-therapies',
  'wound-care': 'wound-care-management',
};

export interface NavDropdownItem {
  label: string;
  href: string;
  slug?: string;
}

export function resolveVerifiedService(slug: string): ClinicalService | undefined {
  const normalized = slug.trim().toLowerCase();
  const canonicalSlug = SERVICE_SLUG_ALIASES[normalized] ?? normalized;
  return CLINICAL_SERVICES.find((service) => service.slug === canonicalSlug);
}

export function getServicesDropdownItems(): NavDropdownItem[] {
  return [
    { label: 'All Services', href: '/services' },
    ...CLINICAL_SERVICES.map((service) => ({
      label: service.title,
      href: `/services/${service.slug}`,
      slug: service.slug,
    })),
  ];
}

export function getAlternatingLayoutSide(index: number): {
  imageSide: 'left' | 'right';
  textSide: 'left' | 'right';
} {
  const isEven = index % 2 === 0;
  return {
    imageSide: isEven ? 'left' : 'right',
    textSide: isEven ? 'right' : 'left',
  };
}
