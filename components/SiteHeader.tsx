'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SITE_CONFIG } from '@/lib/site-data';

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand lockup with attached Napa Community Health Center logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700"
        >
          <Image
            src={SITE_CONFIG.logoPath}
            alt="Napa Community Health Center logo"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-md object-contain"
            priority
          />
          <span className="font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg">
            Napa Community Health Center
          </span>
        </Link>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          <Link
            href="/"
            className="shrink-0 whitespace-nowrap rounded text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 hover:underline hover:decoration-lime-600 hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700"
          >
            Home
          </Link>

          {/* About Us dropdown menu containing About Us and FAQ */}
          <div
            className="relative"
            onMouseEnter={() => setAboutMenuOpen(true)}
            onMouseLeave={() => setAboutMenuOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                href="/about"
                className="shrink-0 whitespace-nowrap rounded text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 hover:underline hover:decoration-lime-600 hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700"
              >
                About Us
              </Link>
              <button
                type="button"
                aria-expanded={aboutMenuOpen}
                aria-label="Toggle About Us submenu"
                onClick={() => setAboutMenuOpen((prev) => !prev)}
                className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-500 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    aboutMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {aboutMenuOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full pt-2 w-48 z-50"
              >
                <div className="rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
                  <Link
                    href="/about"
                    role="menuitem"
                    onClick={() => setAboutMenuOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/faq"
                    role="menuitem"
                    onClick={() => setAboutMenuOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  >
                    FAQ
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#services"
            className="shrink-0 whitespace-nowrap rounded text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 hover:underline hover:decoration-lime-600 hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700"
          >
            Services
          </Link>
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/#contact"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-lime-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-lime-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700 focus-visible:ring-offset-2 sm:inline-flex"
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                About Us
              </Link>
              <Link
                href="/#services"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                Services
              </Link>
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-lime-700 px-4 text-sm font-semibold text-white hover:bg-lime-800"
              >
                Contact Us
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
