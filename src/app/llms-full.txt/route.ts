import { cleanHtml, dropClaims, textOf, tidyTitle } from '@/lib/clean';
import { pageContentHtml } from '@/lib/page-content';
import { getPages } from '@/lib/content';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

// llms-full.txt: the full text of every service and visa page in one plain file, for AI assistants that read whole sites.
export function GET() {
  const parts = getPages()
    // The page as visitors see it: the written page where there is one, otherwise the old text without unsupported claims.
    .map((p) => ({ p, text: textOf(pageContentHtml(p.path) ?? dropClaims(cleanHtml(p.content_html, p.title))) }))
    .filter((x) => x.text.split(' ').length >= 40)
    .map(({ p, text }) => `## ${tidyTitle(p.title)}\nURL: ${p.url}\n\n${text}`);
  const head = `# ${site.name}\n\n> ${site.description}\n\nPhone / WhatsApp: ${site.phone} | Phone: ${site.phone2} | Email: ${site.email} | ${site.address.street}, ${site.address.display} | Office hours: ${site.hours.display}\n`;
  return new Response([head, ...parts].join('\n\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
