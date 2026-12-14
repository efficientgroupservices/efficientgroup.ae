#!/usr/bin/env python3
"""Tells Bing, Yandex and other IndexNow engines (Bing's index also feeds ChatGPT search) that the site's pages changed.
Run ONCE after the new site is live on efficientgroup.ae, and again whenever you publish or update pages:
    python3 scripts/indexnow.py
The key file public/9b923b115ae8a8092b0113e104c23bbf.txt proves you own the site."""
import json, re, urllib.request
HOST = 'efficientgroup.ae'; KEY = '9b923b115ae8a8092b0113e104c23bbf'
xml = urllib.request.urlopen(f'https://{HOST}/sitemap.xml', timeout=30).read().decode()
urls = re.findall(r'<loc>(.*?)</loc>', xml)
body = json.dumps({'host': HOST, 'key': KEY, 'keyLocation': f'https://{HOST}/{KEY}.txt', 'urlList': urls}).encode()
req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, headers={'Content-Type': 'application/json; charset=utf-8'})
print(len(urls), 'URLs submitted, status', urllib.request.urlopen(req, timeout=30).status)
