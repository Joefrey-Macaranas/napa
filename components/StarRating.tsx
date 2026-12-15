import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  showNumeric?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<StarRatingProps['size']>, string> = {
  sm: 'h-4 w-4',
  md: 'h-[18px] w-[18px]',
  lg: 'h-5 w-5',
};

export function StarRating({
  rating,
  size = 'sm',
  showNumeric = false,
}: StarRatingProps) {
  const clamped = Math.min(5, Math.max(0, Math.round(rating * 2) / 2));
  const iconClass = SIZE_CLASSES[size];

  return (
    <div className="inline-flex items-center gap-2">
      <div
        className="inline-flex items-center gap-0.5"
        aria-label={`${clamped.toFixed(1)} out of 5 stars`}
        role="img"
      >
        {[1, 2, 3, 4, 5].map((position) => {
          const isFull = clamped >= position;
          const isHalf = !isFull && clamped >= position - 0.5;

          return (
            <span key={position} className={`relative inline-flex ${iconClass}`}>
              <Star
                className={`${iconClass} text-amber-300 fill-transparent`}
                aria-hidden="true"
              />
              {isFull && (
                <Star
                  className={`${iconClass} absolute inset-0 fill-amber-500 text-amber-500`}
                  aria-hidden="true"
                />
              )}
              {isHalf && (
                <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                  <Star
                    className={`${iconClass} fill-amber-500 text-amber-500`}
                    aria-hidden="true"
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showNumeric && (
        <span className="text-xs font-semibold text-slate-700 tabular-nums">
          {clamped.toFixed(1)}
        </span>
      )}
    </div>
  );
}

export function formatReviewDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
