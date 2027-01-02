"""한국샵 글씨체(2MB)를 셋으로 나눈다. 모양은 같고, 화면에 나온 글자가 든 파일만 받는다.  python3 tools/split_font.py
1 = 지금 샵에 쓰는 글자 · 2 = 나머지 흔한 글자(KS X 1001) · 3 = 드문 글자. 새 옷 이름에 없던 글자가 나와도 2 · 3 에서 찾는다."""
import os, re, json
from fontTools import subset
from fontTools.ttLib import TTFont
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); S = 'shop-kr/fonts/PretendardVariable.woff2'
ok = lambda c: 0x1100 <= c <= 0x11FF or 0x3130 <= c <= 0x318F or 0xAC00 <= c <= 0xD7A3
have = {c for c in TTFont(S).getBestCmap() if ok(c)}; tx = open('data/products.json', encoding='utf-8').read()
for f in ('twin/app.js', 'twin/fun.js', 'twin/pages.js', 'doll/doll.js', 'doll/rack.js', 'index.html', 'kr.html'): tx += re.sub(r'/\*.*?\*/', '', open(f, encoding='utf-8').read(), flags=re.S)
a = {ord(c) for c in tx} & have; ks = set()
for hi in range(0xB0, 0xC9):
    for lo in range(0xA1, 0xFF): ks.add(ord(bytes([hi, lo]).decode('euc-kr')))
b = (ks & have) - a; c = have - a - b; css = ''
def rng(s):
    s = sorted(s); o = []; i = 0
    while i < len(s):
        j = i
        while j + 1 < len(s) and s[j + 1] == s[j] + 1: j += 1
        o.append('U+%X' % s[i] + ('-%X' % s[j] if j > i else '')); i = j + 1
    return ','.join(o)
for n, s in ((3, c), (2, b), (1, a)):
    op = subset.Options(); op.flavor = 'woff2'; op.layout_features = ['*']; op.notdef_outline = True
    f = subset.load_font(S, op); z = subset.Subsetter(op); z.populate(unicodes=s); z.subset(f); out = 'shop-kr/fonts/pre-%d.woff2' % n; subset.save_font(f, out, op)
    css += "@font-face{font-family:'PretendardVar';src:url('../shop-kr/fonts/pre-%d.woff2') format('woff2-variations');font-weight:45 920;font-display:swap;unicode-range:%s}\n" % (n, rng(s)); print(out, len(s), '글자', os.path.getsize(out) // 1024, 'KB')
open('twin/font.css', 'w', encoding='utf-8').write('/* tools/split_font.py 가 만든다. 손으로 고치지 않는다 */\n' + css)
