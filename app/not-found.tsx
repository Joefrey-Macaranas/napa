import Link from 'next/link';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-md text-center">
          <p className="text-sm font-semibold text-lime-700">Page Not Found</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-slate-900">
            We could not find that page
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Return to Napa Community Health Center’s homepage or explore our clinical services.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-lg bg-lime-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-lime-800"
            >
              Return Home
            </Link>
            <Link
              href="/#services"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              View Services
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
