"""옷마다 그 옷 사진이 뜨는 링크를 만든다.  python3 tools/make_links.py
한국샵 s/C069.html (그림 s/img/C069.jpg) · 태국샵 t/C069.html (그림 t/img/C069.jpg)
상품이나 착용컷(data/products.json, img/fit_kr/list.json)이 바뀌면 다시 돌린다. 안 바뀐 그림은 다시 만들지 않는다.
사진은 자르기만 한다(합성 안 함). 왼쪽 = 진짜 옷 사진, 오른쪽 = 착용컷. 착용컷이 없으면 옷 사진 두 장."""
import json, os, html, hashlib
from PIL import Image
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
URL = 'https://dreamstudiovintage.pages.dev/'   # 2027-01-02 깃허브 → 클라우드플레어
W, H, GAP = 800, 420, 4
d = json.load(open('data/products.json', encoding='utf-8')); d = d if isinstance(d, list) else d.get('products', d.get('items'))
KF = json.load(open('img/fit_kr/list.json', encoding='utf-8')); HIDE = set(KF.get('mirror', [])) | set(KF.get('hold', []))
ARCH = {g['src'] for p in d for g in p['gallery'] if g['kind'] == 'fit' and not g.get('who') and p['code'] not in ('C069', 'C025', 'B015')}
def worn(p, kr):
    fits = [g for g in p['gallery'] if g['kind'] == 'fit' and os.path.exists(g['src']) and not (p['code'] in HIDE and '/fit/' in g['src'])]   # 보관한 거울 사진은 두 샵 다 안 쓴다
    if kr:
        for w in 'wm':
            if p['code'] in KF.get(w, []): return 'img/fit_kr/%s/%s.jpg' % (w, p['code'])
        fits = [g for g in fits if g.get('who') ]
    else: fits.sort(key=lambda g: bool(g.get('who')))      # 태국샵은 채널 주인 사진이 먼저
    return fits[0]['src'] if fits else None
def crop(f, w, h, top):
    m = Image.open(f).convert('RGB')
    if f.startswith(('img/fit/', 'img/fit_m/')) and f in ARCH: m = m.crop((round(m.width * .2), round(m.height * .3), round(m.width * .8), m.height))   # 아치 거울 사진은 사람이 작아서 가운데만
    k = max(w / m.width, h / m.height); m = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)
    y = round((m.height - h) * top); x = (m.width - w) // 2; return m.crop((x, y, x + w, y + h))
def picture(p, kr, out):
    f = worn(p, kr); real = [g['src'] for g in p['gallery'] if g['kind'] == 'real' and os.path.exists(g['src'])]
    b = f or (real[1] if len(real) > 1 else None); w = (W - GAP) // 2 if b else W
    o = Image.new('RGB', (W, H), '#fff'); o.paste(crop(p['img'], w, H, .5), (0, 0))
    if b: o.paste(crop(b, w, H, .1 if f else .5), (W - w, 0))
    o.save(out, quality=82, optimize=True, progressive=True)
def sig(p, kr):
    f = worn(p, kr); real = [g['src'] for g in p['gallery'] if g['kind'] == 'real' and os.path.exists(g['src'])]; h = hashlib.md5(b'3' if f in ARCH else b'2')
    for x in (p['img'], f or (real[1] if len(real) > 1 else '')):
        if x: h.update(open(x, 'rb').read())
    return h.hexdigest()[:8]
e = lambda s: html.escape(str(s), quote=True)
made = 0
for kr, dr in ((True, 's'), (False, 't')):
    os.makedirs(dr + '/img', exist_ok=True); keep = set()
    for p in d:
        if kr and p.get('thOnly'):   # 태국샵에만 파는 옷은 한국 링크를 안 만든다
            for f in ('s/%s.html' % p['code'], 's/img/%s.jpg' % p['code']):
                if os.path.exists(f): os.remove(f)
            continue
        c = p['code']; v = sig(p, kr); pic = '%s/img/%s.jpg' % (dr, c); pg = '%s/%s.html' % (dr, c); keep.add(c)
        if not (os.path.exists(pic) and os.path.exists(pg) and '.jpg?v=' + v in open(pg, encoding='utf-8').read()): picture(p, kr, pic); made += 1
        name = '%s %s' % (p['brandKo'] if kr else p['brand'], p['nameKo'] if kr else p['nameTh'])
        size = ('사이즈 ' if kr else 'ไซซ์ ') + str(p['size']); site = '드림스튜디오빈티지' if kr else 'ดรีมห้องเสื้อ'
        desc = size + (' · 딱 한 벌이에요' if kr else ' · มีตัวเดียว'); go = ('../kr.html?lang=ko&mode=kr' if kr else '../index.html') + '#/p/' + c
        new = ('kr?lang=ko&mode=kr' if kr else '') + '#/p/' + c   # 예전 주소에서 열면 새 주소의 같은 옷으로 바로 간다
        t = '''<!DOCTYPE html>
<html lang="%s"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>%s</title><meta name="description" content="%s"><meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:site_name" content="%s"><meta property="og:title" content="%s"><meta property="og:description" content="%s">
<meta property="og:url" content="%s"><meta property="og:image" content="%s"><meta property="og:image:width" content="%d"><meta property="og:image:height" content="%d"><meta name="twitter:card" content="summary_large_image">
<script>location.replace(/\\.github\\.io$/.test(location.hostname) ? %s : %s);</script></head>
<body><p><a href="%s">%s</a></p></body></html>
''' % ('ko' if kr else 'th', e(name), e(desc), e(site), e(name), e(desc), URL + pg[:-5], URL + pic + '?v=' + v, W, H, json.dumps(URL + new), json.dumps('../' + new), e(go), e(name))   # 새 주소에서는 .html 없이 바로 가야 한 번 덜 돌아간다
        if not os.path.exists(pg) or open(pg, encoding='utf-8').read() != t: open(pg, 'w', encoding='utf-8').write(t)
print('상품', len(d), '새로 만든 그림', made)
