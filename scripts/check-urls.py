#!/usr/bin/env python3
"""Checks every URL from the old WordPress sitemaps against a running build.
Usage: npm run build && npm start  (in another terminal)  then  python3 scripts/check-urls.py http://localhost:3000
A URL passes when it returns 200 with the same <title>, description and canonical as the old site, or a 301/308 redirect."""
import csv, html, json, re, sys, urllib.request, urllib.error, glob, os
base = (sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:3000').rstrip('/')
root = os.path.join(os.path.dirname(__file__), '..', 'data')
seo = {}
for f in ['pages', 'posts']:
    for e in json.load(open(os.path.join(root, f + '.json'))): seo[e['path']] = e['seo']
for terms in json.load(open(os.path.join(root, 'taxonomies.json'))).values():
    for t in terms: seo[t['path']] = t['seo']
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None
opener = urllib.request.build_opener(NoRedirect)
ok = redirects = 0; problems = []
for row in csv.DictReader(open(os.path.join(root, 'efficientgroup-all-urls.csv'))):
    path = row['Path']
    try:
        r = opener.open(base + path, timeout=30); status = r.status; body = r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        status = e.code; body = ''; loc = e.headers.get('Location', '')
    if status in (301, 308): redirects += 1; continue
    if status != 200: problems.append((path, f'status {status}')); continue
    want = seo.get(path)
    title = html.unescape((re.search(r'<title>(.*?)</title>', body, re.S) or [0, ''])[1])
    desc = html.unescape((re.search(r'<meta name="description" content="(.*?)"', body, re.S) or [0, ''])[1])
    canon = (re.search(r'<link rel="canonical" href="(.*?)"', body) or [0, ''])[1]
    errs = []
    if want:
        if title != re.sub(r'\s+', ' ', want['title']).strip(): errs.append(f'title: {title!r}')
        wrong = want['description'].startswith('Manpower Supply Services in Dubai') and path != '/manpower-supplier-in-uae/'  # old page showed another page's text
        rewritten = path in ('/faq/', '/websites-development-services/')  # old description was the theme's sample text; rewritten on purpose
        old = re.sub(r'Green\s+Apple\s+Travel(?:\s+(?:and|&)\s+Tourism)?', 'Efficient Group of Companies', want['description'], flags=re.I)  # company name corrected on purpose
        old = re.sub(r'\bfor over a decade\b', 'for over 15 years', re.sub(r'\bover a decade of experience\b', 'over 15 years of experience', re.sub(r'\bover 10 years\b', 'over 15 years', old, flags=re.I), flags=re.I), flags=re.I)  # company age updated on purpose
        if want['description'] and not wrong and not rewritten and desc != old: errs.append('description differs')  # empty old descriptions get a new specific one
    if canon != 'https://efficientgroup.ae' + path: errs.append(f'canonical: {canon!r}')
    if errs: problems.append((path, '; '.join(errs)))
    else: ok += 1
print(f'{ok} pages identical, {redirects} redirected, {len(problems)} problems')
for p in problems: print(' ', *p)
sys.exit(1 if problems else 0)
