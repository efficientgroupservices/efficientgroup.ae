'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// The menus are plain CSS (hover / focus) and <details>, so they work without JavaScript.
// With JavaScript, this closes them as soon as a link inside is clicked, and again whenever the page changes.
function closeMenus() {
  document.querySelectorAll<HTMLDetailsElement>('header details[open]').forEach((d) => (d.open = false));
  const active = document.activeElement as HTMLElement | null;
  if (active?.closest('header nav')) active.blur();
}

export function MenuAutoClose() {
  const pathname = usePathname();

  useEffect(closeMenus, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('header nav a[href]');
      if (!link) return;
      closeMenus();
      // Desktop dropdown: it opens on hover, so keep it hidden until the mouse leaves that menu item.
      const item = link.closest<HTMLElement>('li.group');
      const panel = item?.querySelector<HTMLElement>(':scope > div');
      if (item && panel) {
        panel.style.visibility = 'hidden';
        panel.style.opacity = '0';
        item.addEventListener(
          'mouseleave',
          () => {
            panel.style.visibility = '';
            panel.style.opacity = '';
          },
          { once: true },
        );
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
