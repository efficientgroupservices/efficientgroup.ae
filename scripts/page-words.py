#!/usr/bin/env python3
"""Counts the words of the written content on built service pages. Run after `npm run build`:
    python3 scripts/page-words.py business-setup company-pro-services
    python3 scripts/page-words.py --all          (every page, shortest first)
    python3 scripts/page-words.py /2024/09/13/how-to-check-du-balance/   (a blog post: give its path)
Counts from the first <h2> of the page content to the "Please note" heading: the lead paragraph, the menu,
the footer and the site's standard blocks are not counted. Exits 1 if a named page has fewer than 2,500 words
or fewer than 6 FAQs."""
import json, os, re, sys
ROOT = os.path.join(os.path.dirname(__file__), '..')
def count(slug):
    post = slug.startswith('/')
    f = os.path.join(ROOT, '.next/server/app', slug.strip('/') + '.html')
    if not os.path.exists(f): return None, 0
    h = open(f, encoding='utf-8').read()
    if post:  # blog post: the article body, from the title to the "Need help" box or the end of the article
        i = h.find('<h1'); i = h.find('</h1>', i)
        j = min([k for k in (h.find('<aside', i), h.find('</article>', i)) if k > i] or [-1])
        body = h[i + 5:j] if j > i >= 0 else ''
        return len(re.sub('<[^>]+>', ' ', body).split()), body.count('<details')
    i = h.find('<h2', h.find('<h1')); j = h.find('Please note')
    if j < 0: j = h.find('Related services')
    if j < 0: j = h.find('</main>')
    body = h[i:j] if j > i >= 0 else ''
    return len(re.sub('<[^>]+>', ' ', body).split()), body.count('<details')
args = sys.argv[1:]
if args == ['--all']:
    rows = sorted((count(p['slug'])[0] or 0, p['slug']) for p in json.load(open(os.path.join(ROOT, 'data/pages.json'), encoding='utf-8')))
    for w, s in rows: print(w, s)
    print(sum(1 for w, _ in rows if w >= 2500), 'of', len(rows), 'pages have 2,500+ words')
    sys.exit(0)
bad = False
for slug in args:
    w, faqs = count(slug)
    ok = w is not None and w >= 2500 and faqs >= 6
    bad |= not ok
    print(('OK  ' if ok else 'FAIL'), slug, 'words:', w, 'FAQs:', faqs)
sys.exit(1 if bad or not args else 0)
