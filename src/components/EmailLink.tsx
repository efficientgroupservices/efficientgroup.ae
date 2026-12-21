import { site } from '@/lib/site';

// The email address as plain text that search engines and AI assistants can read. The CDN in front of the site
// replaces email addresses with a protected link that crawlers cannot read; the email_off comments switch that off for
// this one link (audit F-12, 21 Dec 2026). The comments only survive as raw HTML, hence dangerouslySetInnerHTML.
export function EmailLink({ className = '' }: { className?: string }) {
  const html = `<!--email_off--><a href="mailto:${site.email}" class="${className}">${site.email}</a><!--/email_off-->`;
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
