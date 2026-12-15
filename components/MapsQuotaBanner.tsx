'use client';

import React, { useEffect, useState } from 'react';
import { shouldTriggerQuotaExceededEvent } from '@/lib/maps-helpers';

export function MapsQuotaBanner() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const win = window as Window & { gm_authFailure?: () => void };
    const previousAuthFailure = win.gm_authFailure;
    const origError = console.error;

    const triggerQuota = () => {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    };

    win.gm_authFailure = () => {
      if (typeof previousAuthFailure === 'function') {
        previousAuthFailure();
      }
      triggerQuota();
    };

    console.error = (...args: unknown[]) => {
      origError.apply(console, args);
      if (shouldTriggerQuotaExceededEvent(args)) {
        triggerQuota();
      }
    };

    const handleQuotaEvent = () => {
      setQuotaExceeded(true);
    };

    window.addEventListener('gmp-quota-exceeded', handleQuotaEvent);

    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaEvent);
      win.gm_authFailure = previousAuthFailure;
      console.error = origError;
    };
  }, []);

  if (!quotaExceeded) {
    return null;
  }

  return (
    <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
      <span>
        Google Maps Platform quota reached. If you are the app owner, visit{' '}
        <a
          href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-amber-950 hover:text-amber-800"
        >
          maps developer site
        </a>{' '}
        for instructions to update your account.
      </span>
    </div>
  );
}
