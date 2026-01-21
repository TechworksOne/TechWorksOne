'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Inicio' },
  { href: '/portfolio', label: 'Portafolio' },
  { href: '/contact', label: 'Contacto' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-black/10 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-xl ring-1 ring-black/10">
              <Image
                src="/brand/logo.jpeg"
                alt="TechWorks One"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight text-[#004040]">
                TechWorks One
              </p>
              <p className="text-[11px] text-black/60">Software Solutions</p>
            </div>
          </Link>

          {/* Nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    'rounded-xl px-3 py-2 text-sm font-medium transition',
                    active
                      ? 'bg-[#004040]/10 text-[#004040]'
                      : 'text-black/70 hover:bg-black/5 hover:text-black',
                  ].join(' ')}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden rounded-xl border border-[#C09010]/50 bg-gradient-to-r from-[#004040] to-[#005050] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 md:inline-flex"
            >
              Solicitar Cotización
            </Link>

            {/* Mobile quick link */}
            <Link
              href="/portfolio"
              className="inline-flex rounded-xl border border-black/10 bg-white px-3 py-2 text-sm font-semibold text-[#004040] shadow-sm transition hover:bg-black/5 md:hidden"
            >
              Ver Portafolio
            </Link>
          </div>
        </div>

        {/* Dorado “branding line” */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C09010] to-transparent opacity-80" />
      </div>
    </header>
  );
}
