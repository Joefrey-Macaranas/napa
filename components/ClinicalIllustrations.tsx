import React from 'react';
import Image from 'next/image';
import { SITE_PHOTOS, getPhotoForTourChapter } from '@/lib/site-images';

export function HeroCareSceneIllustration() {
  const photo = SITE_PHOTOS.hero;

  return (
    <div className="relative h-full w-full min-h-[340px] lg:min-h-[440px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 50vw"
        referrerPolicy="no-referrer"
        className={`object-cover ${photo.objectPosition}`}
      />

      {/* Bottom measured contrast scrim */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/85 via-slate-900/45 to-transparent px-5 py-4 text-white">
        <p className="text-sm font-semibold tracking-tight">
          24-Hour Skilled Nursing &amp; Rehabilitation in Napa, CA
        </p>
        <p className="mt-0.5 text-xs text-slate-200">
          Individualized care plans · 180 licensed beds · Physician-coordinated recovery
        </p>
      </div>
    </div>
  );
}

export function FacilitySceneVisual({ activeChapterId }: { activeChapterId: string }) {
  const photo = getPhotoForTourChapter(activeChapterId);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 58vw"
        referrerPolicy="no-referrer"
        className={`object-cover ${photo.objectPosition}`}
      />
    </div>
  );
}
