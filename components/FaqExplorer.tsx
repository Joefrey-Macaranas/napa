'use client';

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Minus, Plus, Search, X } from 'lucide-react';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  type FaqCategoryId,
} from '@/lib/about-faq-data';

export function FaqExplorer() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | FaqCategoryId>('all');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'gen-1': true,
    'svc-2': true,
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.categoryId === selectedCategory;
      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;
      return (
        item.question.toLowerCase().includes(normalizedQuery) ||
        item.answer.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [normalizedQuery, selectedCategory]);

  const groupedCategories = useMemo(() => {
    return FAQ_CATEGORIES.map((category) => ({
      ...category,
      items: filteredItems.filter((item) => item.categoryId === category.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredItems]);

  function toggleQuestion(id: string) {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  function clearFilters() {
    setSearchQuery('');
    setSelectedCategory('all');
  }

  return (
    <div className="space-y-8">
      {/* Search & Category Controls */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <div className="relative">
          <label htmlFor="faq-search-input" className="sr-only">
            Search frequently asked questions
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
          />
          <input
            id="faq-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search frequently asked questions..."
            className="block w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-24 text-sm text-slate-900 placeholder:text-slate-400 focus:border-lime-700 focus:outline-none focus:ring-2 focus:ring-lime-700/20 sm:text-base"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 inline-flex min-h-[34px] -translate-y-1/2 items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <X className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter questions by category"
          className="mt-4 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            All Categories ({FAQ_ITEMS.length})
          </button>
          {FAQ_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === category.id
                  ? 'bg-lime-700 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>
      </div>

      {/* Results Summary */}
      {(normalizedQuery || selectedCategory !== 'all') && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-slate-900">{filteredItems.length}</span>{' '}
            {filteredItems.length === 1 ? 'question' : 'questions'}
            {normalizedQuery ? ` matching “${searchQuery.trim()}”` : ''}
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-lime-800 hover:underline"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Accordion Groups or Empty State */}
      {groupedCategories.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
          <h3 className="font-display text-lg font-bold text-slate-900">
            No matching questions found
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            We couldn’t find any FAQ entries matching &ldquo;{searchQuery.trim()}&rdquo;. Try a different keyword, clear your search, or contact our Napa admissions team directly.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-lime-700 px-5 py-2 text-sm font-semibold text-white hover:bg-lime-800"
          >
            Clear Search &amp; Show All Questions
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {groupedCategories.map((group) => (
            <section key={group.id} aria-labelledby={`faq-cat-${group.id}`}>
              <div className="border-b border-slate-200 pb-3">
                <h2
                  id={`faq-cat-${group.id}`}
                  className="font-display text-2xl font-bold tracking-tight text-slate-900"
                >
                  {group.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {group.description}
                </p>
              </div>

              <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                {group.items.map((item) => {
                  const isOpen = Boolean(openIds[item.id]);
                  const triggerId = `faq-trigger-${item.id}`;
                  const panelId = `faq-panel-${item.id}`;

                  return (
                    <div key={item.id}>
                      <h3>
                        <button
                          id={triggerId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleQuestion(item.id)}
                          className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime-700"
                        >
                          <span className="font-display text-base font-semibold text-slate-900">
                            {item.question}
                          </span>
                          <span
                            aria-hidden="true"
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700"
                          >
                            {isOpen ? (
                              <Minus className="h-4 w-4" />
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </span>
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={triggerId}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4">
                              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                                {item.answer}
                              </p>
                              {item.needsVerification && (
                                <p className="mt-2 text-xs font-medium text-slate-500">
                                  Policy verification note: Editable placeholder subject to facility confirmation.
                                </p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
