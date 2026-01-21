import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#004040]/10 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          {/* Left side: Logo and branding */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-lg">
                <Image
                  src="/brand/logo.jpeg"
                  alt="TechWorks One Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <div className="text-lg font-bold text-[#0B1F1F]">TechWorks One</div>
                <div className="text-sm text-[#456565]">Software Solutions</div>
              </div>
            </div>
          </div>

          {/* Right side: Navigation links */}
          <div className="flex items-start justify-start md:justify-end">
            <nav className="flex flex-col gap-3">
              <Link
                href="/"
                className="text-sm font-medium text-[#456565] transition-colors hover:text-[#004040]"
              >
                Inicio
              </Link>
              <Link
                href="/portfolio"
                className="text-sm font-medium text-[#456565] transition-colors hover:text-[#004040]"
              >
                Portafolio
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-[#456565] transition-colors hover:text-[#004040]"
              >
                Contacto
              </Link>
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-[#004040]/20 to-transparent" />

        {/* Bottom row: Copyright */}
        <div className="text-center text-sm text-[#456565]">
          © {currentYear} TechWorks One. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

