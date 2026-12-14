import Image from 'next/image';
import Link from 'next/link';

const LOGO_H = 189;

// Official logo. `light` is the silver/white version for dark backgrounds (footer).
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center" aria-label="Efficient Group of Companies">
      <Image
        src={light ? '/images/logo-light.png' : '/images/logo.png'}
        alt="Efficient Group of Companies"
        width={640}
        height={LOGO_H}
        priority={!light}
        className={light ? 'h-16 w-auto' : 'h-12 w-auto sm:h-14'}
      />
    </Link>
  );
}
