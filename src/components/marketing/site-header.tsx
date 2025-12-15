import Link from "next/link";

const navLinks = [
  { href: "/properties", label: "Properties" },
  { href: "/saudi-arabia", label: "Saudi Arabia" },
  { href: "/stakeone", label: "StakeOne" },
  { href: "/tiers-and-rewards", label: "Tiers & Rewards" },
  { href: "/golden-visa", label: "Golden Visa" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-sm font-semibold tracking-tight text-slate-900">
            Invest
          </Link>
          <nav className="hidden items-center gap-5 md:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-slate-600 hover:text-slate-900"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="#download"
            className="inline-flex h-9 items-center justify-center rounded-xl border border-black/10 bg-white px-3 text-sm font-medium text-slate-900 transition hover:bg-black/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand-teal)] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            Download App
          </Link>
          <Link
            href="#signup"
            className="inline-flex h-9 items-center justify-center rounded-xl bg-[color:var(--color-brand-teal)] px-3 text-sm font-medium text-slate-950 transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand-teal)] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}
