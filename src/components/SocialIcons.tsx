import { site } from '@/lib/site';

const paths: Record<string, string> = {
  tiktok: 'M16.6 3c.3 2.2 1.6 3.6 3.7 3.8v3c-1.3.1-2.5-.3-3.7-1v6.200000000000001c0 5.6-6.1 7.4-9.3 4.6-2.4-2.100000000000001-2.3-6.200000000000001.6-8 1.2-.8 2.7-1 4.1-.7v3.2c-.5-.2-1.1-.2-1.6-.1-1.300000000000001.3-2 1.4-1.8 2.600000000000001.4 2.400000000000002 4.600000000000001 2.1 4.6-1V3h3.4z',
  facebook: 'M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z',
  linkedin: 'M6.5 8.5h-3V20h3V8.5zM5 3.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5zM20.5 13.3c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.7-2.9 1.5V8.5h-3V20h3v-6.1c0-1.4.7-2.5 2-2.5s1.9 1 1.9 2.5V20h3.2v-6.7z',
  youtube: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z',
  x: 'M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z',
  instagram: 'M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1.1-.1-1.4-.1-4.1s0-3 .1-4.1c.1-2.7 1.4-4 4.1-4.1 1.1-.1 1.4-.1 4.1-.1z',
};

export function SocialIcons({ className = '' }: { className?: string }) {
  const items = Object.entries(site.social).filter(([, href]) => href);
  if (!items.length) return null;
  return (
    <ul className={`flex gap-2.5 ${className}`}>
      {items.map(([name, href]) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener"
            aria-label={`Efficient Group on ${name === 'x' ? 'X' : name[0].toUpperCase() + name.slice(1)}`}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/40 text-white transition hover:border-white hover:bg-white/10"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path d={paths[name]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
