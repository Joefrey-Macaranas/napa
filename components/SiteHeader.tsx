'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SITE_CONFIG } from '@/lib/site-data';
import { getServicesDropdownItems } from '@/lib/services-helpers';

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutHovered, setAboutHovered] = useState(false);
  const [aboutPinned, setAboutPinned] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);
  const [servicesPinned, setServicesPinned] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const serviceDropdownItems = getServicesDropdownItems();

  const aboutMenuOpen = aboutHovered || aboutPinned;
  const servicesMenuOpen = servicesHovered || servicesPinned;

  const closeAllDesktopMenus = () => {
    setAboutHovered(false);
    setAboutPinned(false);
    setServicesHovered(false);
    setServicesPinned(false);
  };

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closeAllDesktopMenus();
        setMobileOpen(false);
      }
    }
    function handlePointerDown(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setAboutPinned(false);
        setServicesPinned(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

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
          ref={navRef}
          aria-label="Primary navigation"
          className="hidden items-center gap-5 xl:gap-6 lg:flex"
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
            onMouseEnter={() => {
              setAboutHovered(true);
              setServicesHovered(false);
              setServicesPinned(false);
            }}
            onMouseLeave={() => setAboutHovered(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                href="/about"
                onClick={closeAllDesktopMenus}
                className="shrink-0 whitespace-nowrap rounded text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 hover:underline hover:decoration-lime-600 hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700"
              >
                About Us
              </Link>
              <button
                type="button"
                aria-expanded={aboutMenuOpen}
                aria-label="Toggle About Us submenu"
                onClick={() => {
                  setAboutPinned((prev) => !prev);
                  setServicesHovered(false);
                  setServicesPinned(false);
                }}
                className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-500 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    aboutMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <AnimatePresence>
              {aboutMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14 }}
                  role="menu"
                  aria-label="About Us submenu"
                  className="absolute left-0 top-full pt-2 w-48 z-50"
                >
                  <div className="rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
                    <Link
                      href="/about"
                      role="menuitem"
                      onClick={closeAllDesktopMenus}
                      className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    >
                      About Us
                    </Link>
                    <Link
                      href="/faq"
                      role="menuitem"
                      onClick={closeAllDesktopMenus}
                      className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    >
                      FAQ
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Existing Services navigation item updated with dropdown to /services and verified Napa services */}
          <div
            className="relative"
            onMouseEnter={() => {
              setServicesHovered(true);
              setAboutHovered(false);
              setAboutPinned(false);
            }}
            onMouseLeave={() => setServicesHovered(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                href="/services"
                onClick={closeAllDesktopMenus}
                className="shrink-0 whitespace-nowrap rounded text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 hover:underline hover:decoration-lime-600 hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700"
              >
                Services
              </Link>
              <button
                type="button"
                aria-expanded={servicesMenuOpen}
                aria-label="Toggle Services submenu"
                onClick={() => {
                  setServicesPinned((prev) => !prev);
                  setAboutHovered(false);
                  setAboutPinned(false);
                }}
                className="inline-flex h-6 w-6 items-center justify-center rounded text-slate-500 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    servicesMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <AnimatePresence>
              {servicesMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14 }}
                  role="menu"
                  aria-label="Services submenu"
                  className="absolute left-0 top-full pt-2 w-60 z-50"
                >
                  <div className="rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
                    {serviceDropdownItems.map((item, idx) => (
                      <React.Fragment key={item.href}>
                        <Link
                          href={item.href}
                          role="menuitem"
                          onClick={closeAllDesktopMenus}
                          className={`block rounded-md px-3 py-2 text-sm transition-colors hover:bg-slate-50 hover:text-slate-900 ${
                            idx === 0
                              ? 'font-semibold text-lime-800'
                              : 'font-medium text-slate-700'
                          }`}
                        >
                          {item.label}
                        </Link>
                        {idx === 0 && (
                          <div className="my-1 border-t border-slate-100" aria-hidden="true" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/testimonials"
            onClick={closeAllDesktopMenus}
            className="shrink-0 whitespace-nowrap rounded text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 hover:underline hover:decoration-lime-600 hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-700"
          >
            Testimonials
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
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <Link
                href="/"
                onClick={() => {
                  setMobileAboutOpen(false);
                  setMobileServicesOpen(false);
                  setMobileOpen(false);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                Home
              </Link>

              {/* Expandable Mobile About Us Submenu containing About Us and FAQ */}
              <div>
                <button
                  type="button"
                  aria-expanded={mobileAboutOpen}
                  onClick={() => setMobileAboutOpen((prev) => !prev)}
                  className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                >
                  <span>About Us</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform duration-150 ${
                      mobileAboutOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {mobileAboutOpen && (
                  <div className="mt-1 ml-3 flex flex-col gap-0.5 border-l border-slate-200 pl-3">
                    <Link
                      href="/about"
                      onClick={() => {
                        setMobileAboutOpen(false);
                        setMobileServicesOpen(false);
                        setMobileOpen(false);
                      }}
                      className="flex min-h-[40px] items-center rounded-md px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                    >
                      About Us
                    </Link>
                    <Link
                      href="/faq"
                      onClick={() => {
                        setMobileAboutOpen(false);
                        setMobileServicesOpen(false);
                        setMobileOpen(false);
                      }}
                      className="flex min-h-[40px] items-center rounded-md px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                    >
                      FAQ
                    </Link>
                  </div>
                )}
              </div>

              {/* Expandable Mobile Services Submenu */}
              <div>
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform duration-150 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {mobileServicesOpen && (
                  <div className="mt-1 ml-3 flex flex-col gap-0.5 border-l border-slate-200 pl-3">
                    {serviceDropdownItems.map((item, idx) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => {
                          setMobileAboutOpen(false);
                          setMobileServicesOpen(false);
                          setMobileOpen(false);
                        }}
                        className={`flex min-h-[40px] items-center rounded-md px-3 text-sm transition-colors hover:bg-slate-50 hover:text-slate-900 ${
                          idx === 0
                            ? 'font-semibold text-lime-800'
                            : 'font-medium text-slate-600'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/testimonials"
                onClick={() => {
                  setMobileAboutOpen(false);
                  setMobileServicesOpen(false);
                  setMobileOpen(false);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                Testimonials
              </Link>

              <Link
                href="/#contact"
                onClick={() => {
                  setMobileAboutOpen(false);
                  setMobileServicesOpen(false);
                  setMobileOpen(false);
                }}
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
