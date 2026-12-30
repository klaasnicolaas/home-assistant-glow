"""Check that every internal link and #anchor in build/ exists."""
import re, sys
from pathlib import Path
from urllib.parse import unquote
root = Path('build'); pages = {}
for f in root.rglob('*.html'):
    s = f.read_text(); pages['/' + str(f.relative_to(root)).removesuffix('index.html')] = s
ids = {p: set(re.findall(r'\sid="([^"]+)"', s)) for p, s in pages.items()}
bad = 0
for p, s in pages.items():
    for h in set(re.findall(r'(?:href|src)="([^"]+)"', s)):
        if re.match(r'(https?:|mailto:|data:|tel:)', h): continue
        path, _, frag = h.partition('#'); path = unquote(path.split('?')[0]) or p
        if not path.startswith('/'): print(p, 'relative link', h); bad += 1; continue
        if path not in pages and not (root / path[1:]).is_file(): print(p, 'missing', h); bad += 1
        elif frag and path in ids and frag not in ids[path] and not path.startswith('/setup/'): print(p, 'no anchor', h); bad += 1
print(len(pages), 'pages,', bad, 'problems'); sys.exit(bool(bad))
