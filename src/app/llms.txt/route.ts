import { tidyTitle } from '@/lib/clean';
import { getPages, getPosts } from '@/lib/content';
import { allGroups } from '@/lib/nav';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

// llms.txt: a plain-text guide to the site for AI assistants (ChatGPT, Claude, Perplexity…).
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const groups = allGroups;
  const listed = new Set(groups.flatMap((g) => g.links.map((l) => l.href)));
  const other = getPages().filter((p) => !listed.has(p.path));
  const body = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `- Location: ${site.address.street}, ${site.address.display}`,
    `- Office hours: ${site.hours.display}`,
    `- Phone / WhatsApp: ${site.phone}`,
    `- Phone: ${site.phone2}`,
    `- Email: ${site.email}`,
    `- Website: ${site.url}/`,
    '',
    ...groups.flatMap((g) => [`## ${g.title}`, '', ...g.links.map((l) => `- [${l.label}](${u(l.href)})`), '']),
    '## Other pages',
    '',
    ...other.map((p) => `- [${tidyTitle(p.title)}](${u(p.path)})`),
    '',
    '## Guides and news',
    '',
    ...getPosts().slice(0, 40).map((p) => `- [${p.title}](${u(p.path)})`),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
