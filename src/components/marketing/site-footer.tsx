import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-[color:var(--color-surface-subtle)]">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-2">
            <div className="text-sm font-semibold text-slate-900">Invest</div>
            <p className="text-sm text-slate-600">
              Investing involves risk. Past performance is not indicative of future results.
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-semibold text-slate-900">Explore</div>
            <div className="grid gap-1 text-sm text-slate-600">
              <Link href="/properties" className="hover:text-slate-900">
                Properties
              </Link>
              <Link href="/saudi-arabia" className="hover:text-slate-900">
                Saudi Arabia
              </Link>
              <Link href="/stakeone" className="hover:text-slate-900">
                StakeOne
              </Link>
              <Link href="/tiers-and-rewards" className="hover:text-slate-900">
                Tiers & Rewards
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-semibold text-slate-900">Visas</div>
            <div className="grid gap-1 text-sm text-slate-600">
              <Link href="/golden-visa" className="hover:text-slate-900">
                Golden Visa
              </Link>
              <Link href="/retirement-visa" className="hover:text-slate-900">
                Retirement Visa
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-slate-900">Get the app</div>
            <div className="grid gap-2">
              <a
                href="#"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-4 text-sm font-medium text-slate-900 shadow-sm ring-1 ring-black/10 hover:bg-black/[0.03]"
              >
                App Store
              </a>
              <a
                href="#"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-4 text-sm font-medium text-slate-900 shadow-sm ring-1 ring-black/10 hover:bg-black/[0.03]"
              >
                Google Play
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-black/5 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} Invest. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-700">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-700">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
