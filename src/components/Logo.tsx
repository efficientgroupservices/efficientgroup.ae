import Link from 'next/link';

// Temporary vector version of the logo in the design. Replace with the official logo file when available
// (put it in /public/images/logo.svg and swap the <svg> for an <Image>).
export function LogoMark({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M6 30c4-14 18-24 36-22-12 3-22 10-27 22-2 5-6 6-9 0z" fill="#3fae49" />
      <path d="M8 38c8 4 22 3 32-8-9 4-18 5-26 2-3-1-5 2-6 6z" fill="#1565d8" />
      <path d="M14 24c6-6 14-9 22-9-8 3-14 8-18 14-1 2-4 0-4-5z" fill="#0f3170" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Efficient Group of Companies — home">
      <LogoMark />
      <span className="leading-none">
        <span className={`block text-[1.35rem] font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}>Efficient Group</span>
        <span className={`block text-[0.95rem] font-medium ${light ? 'text-white/85' : 'text-navy-800'}`}>of Companies</span>
      </span>
    </Link>
  );
}
