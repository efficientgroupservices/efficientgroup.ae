'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function ActiveLink({ href, children }: { href: string; children: React.ReactNode }) {
  const path = usePathname();
  const active = href === '/' ? path === '/' : path?.startsWith(href);
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`relative whitespace-nowrap rounded-md px-2.5 py-2 text-[0.9rem] font-semibold hover:text-brand-600 ${
        active ? 'text-leaf-600 after:absolute after:inset-x-2.5 after:-bottom-[0.95rem] after:h-0.5 after:bg-leaf-500' : 'text-navy-900'
      }`}
    >
      {children}
    </Link>
  );
}
