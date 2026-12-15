import type { StaticImageData } from 'next/image';

import heroCaregiverResident from '@/src/assets/images/hero_caregiver_resident_1797289412347.jpg';
import aboutFacilityCare from '@/src/assets/images/about_facility_care_1797289412682.jpg';
import serviceSocialSupport from '@/src/assets/images/service_social_support_1797289414104.jpg';
import serviceIvTherapy from '@/src/assets/images/service_iv_therapy_1797289414014.jpg';
import serviceWoundCare from '@/src/assets/images/service_wound_care_1797289414540.jpg';
import serviceCardiacCare from '@/src/assets/images/service_cardiac_care_1797289414533.jpg';

export interface SitePhotoAsset {
  src: StaticImageData;
  alt: string;
  objectPosition: string;
  filename: string;
}

export const SITE_PHOTOS = {
  hero: {
    src: heroCaregiverResident,
    alt: 'Smiling registered nurse conversing warmly with an older gentleman resident at Napa Community Health Center',
    objectPosition: 'object-center',
    filename: 'hero_caregiver_resident_1797289412347.jpg',
  },
  aboutFacility: {
    src: aboutFacilityCare,
    alt: 'Physical therapists and nurses assisting residents inside the bright Napa Community Health Center rehabilitation room',
    objectPosition: 'object-center',
    filename: 'about_facility_care_1797289412682.jpg',
  },
  socialSupport: {
    src: serviceSocialSupport,
    alt: 'Social services coordinator meeting with a resident and family member in a sunlit Napa lounge',
    objectPosition: 'object-center',
    filename: 'service_social_support_1797289414104.jpg',
  },
  ivTherapy: {
    src: serviceIvTherapy,
    alt: 'Registered nurse checking a sterile IV infusion pump beside a comfortable patient at Napa Community Health Center',
    objectPosition: 'object-center',
    filename: 'service_iv_therapy_1797289414014.jpg',
  },
  woundCare: {
    src: serviceWoundCare,
    alt: 'Licensed wound care nurse gently applying a sterile dressing to a resident forearm',
    objectPosition: 'object-center',
    filename: 'service_wound_care_1797289414540.jpg',
  },
  cardiacCare: {
    src: serviceCardiacCare,
    alt: 'Clinician using a stethoscope and blood pressure monitor during a calm cardiac checkup in a Napa suite',
    objectPosition: 'object-center',
    filename: 'service_cardiac_care_1797289414533.jpg',
  },
} satisfies Record<string, SitePhotoAsset>;

export function getPhotoForServiceSlug(slug: string): SitePhotoAsset {
  switch (slug) {
    case 'iv-therapies':
      return SITE_PHOTOS.ivTherapy;
    case 'wound-care-management':
      return SITE_PHOTOS.woundCare;
    case 'cardiac-care':
      return SITE_PHOTOS.cardiacCare;
    case 'social-services-support':
    case 'mental-health-unit':
      return SITE_PHOTOS.socialSupport;
    case 'nursing-care':
      return SITE_PHOTOS.hero;
    case 'rehabilitation':
    case 'detoxification':
      return SITE_PHOTOS.aboutFacility;
    default:
      return SITE_PHOTOS.aboutFacility;
  }
}

export function getPhotoForTourChapter(chapterId: string): SitePhotoAsset {
  switch (chapterId) {
    case 'nursing-station':
      return SITE_PHOTOS.ivTherapy;
    case 'rehab-gym':
      return SITE_PHOTOS.aboutFacility;
    case 'resident-suites':
      return SITE_PHOTOS.cardiacCare;
    case 'napa-courtyard':
      return SITE_PHOTOS.socialSupport;
    default:
      return SITE_PHOTOS.aboutFacility;
  }
}
