"""Buat PNG/SVG QR langsung ke Google, tanpa dependensi pip atau server eksternal."""
from pathlib import Path
from urllib.parse import urlparse, parse_qs
import json
import re
import struct
import zlib
from qrcodegen import QrCode

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'deliverables/qr'

def chunk(kind, data):
    return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data) & 0xffffffff)

def png(qr, width=1600):
    size = qr.get_size()
    scale = width // (size + 8)
    offset = (width - size * scale) // 2
    rows = []
    for y in range(width):
        row = bytearray([0])
        for x in range(width):
            dark = qr.get_module((x-offset)//scale, (y-offset)//scale)
            row.extend(b'\x24\x25\x1f' if dark else b'\xff\xff\xff')
        rows.append(row)
    return b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', width, width, 8, 2, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(b''.join(rows), 9)) + chunk(b'IEND', b'')

def svg(qr):
    size = qr.get_size()
    modules = ' '.join(f'M{x+4},{y+4}h1v1h-1z' for y in range(size) for x in range(size) if qr.get_module(x,y))
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size+8} {size+8}" width="1600" height="1600" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="{modules}" fill="#24251f"/></svg>\n'

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = []
    for b in json.loads((ROOT / 'data/branches.json').read_text()):
        if b.get('publicationStatus') != 'published' or not b.get('reviewUrl'):
            continue
        if not re.fullmatch(r'[a-z0-9-]+', b['id']) or not b.get('verifiedAt'):
            raise ValueError('ID atau verifikasi cabang tidak valid')
        url = b['reviewUrl']
        u = urlparse(url)
        placeid = parse_qs(u.query).get('placeid', [''])[0]
        direct = u.hostname == 'search.google.com' and u.path == '/local/writereview' and re.fullmatch(r'[A-Za-z0-9_-]+', placeid)
        short = u.hostname == 'g.page' and u.path.endswith('/review')
        if u.scheme != 'https' or u.username or u.password or u.port or not (direct or short):
            raise ValueError('URL ulasan tidak valid')
        qr = QrCode.encode_text(url, QrCode.Ecc.MEDIUM)
        (OUT / f"{b['id']}.png").write_bytes(png(qr))
        (OUT / f"{b['id']}.svg").write_text(svg(qr))
        manifest.append({'id':b['id'], 'name':b['name'], 'url':url, 'physicalScanTested':False})
        print(f"QR {b['name']}: PNG 1600 px dan SVG siap.")
    (OUT / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+'\n')

if __name__ == '__main__':
    main()
