#!/usr/bin/env python3
"""ref-geometry — read a reference's layout off the pixels, so a reconstruction
is transcribed from measurements instead of guessed by eye. 1:1 port from astro version."""
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    sys.exit("needs Pillow:  pip install Pillow")

ROOT = Path(__file__).resolve().parent.parent
REFS = ROOT / "refs" / "works"

def ground(px, W, H):
    ring = [px[x, y] for x in range(0, W, 4) for y in (2, H - 3)]
    ring += [px[x, y] for y in range(0, H, 4) for x in (2, W - 3)]
    ring.sort()
    return ring[len(ring) // 2]

def contrast(v, bg, need):
    return abs(v - bg) >= need

def rows_of_text(px, W, H, bg):
    INK = 90
    inked = [any(contrast(px[x, y], bg, INK) for x in range(0, W, 2)) for y in range(H)]
    bands, start, blank = [], None, 0
    for y, on in enumerate(inked):
        if on:
            if start is None:
                start = y
            blank = 0
        elif start is not None:
            blank += 1
            if blank >= 8:
                bands.append((start, y - blank))
                start = None
                blank = 0
    if start is not None:
        bands.append((start, H - 1))
    return bands

def word_runs(px, W, y0, y1, bg, split=12):
    cols = [any(contrast(px[x, y], bg, 90) for y in range(y0, y1 + 1)) for x in range(W)]
    runs, start, gap = [], None, 0
    for x, on in enumerate(cols):
        if on:
            if start is None:
                start = x
            gap = 0
        elif start is not None:
            gap += 1
            if gap >= split:
                runs.append((start, x - gap))
                start = None
                gap = 0
    if start is not None:
        runs.append((start, W - 1))
    return runs

def blocks(px, W, H, y0, y1, bg):
    xs, ys = [], []
    for y in range(y0, y1):
        for x in range(W):
            if contrast(px[x, y], bg, 24):
                xs.append(x)
                ys.append(y)
    if not xs:
        return None
    return (min(xs), min(ys), max(xs), max(ys))

def report(slug):
    path = REFS / f"{slug}.jpg"
    if not path.exists():
        print(f"  ✗ {slug}: no reference at refs/works/{slug}.jpg")
        return
    im = Image.open(path).convert("L")
    W, H = im.size
    px = im.load()
    pct = lambda v, tot: f"{v / tot * 100:.2f}"
    bg = ground(px, W, H)
    print(f"\n─── {slug}  ({W}×{H}, aspect {W / H:.3f}, ground L={bg} {'light' if bg > 127 else 'dark'}) ───")
    bands = rows_of_text(px, W, H, bg)
    print(f"  text rows ({len(bands)}):")
    for y0, y1 in bands[:14]:
        runs = word_runs(px, W, y0, y1, bg)
        h = y1 - y0 + 1
        loc = f"y {y0}→{y1} ({pct(y0, H)}%→{pct(y1, H)}%)  capH={h}px ({pct(h, W)}cqw)"
        print(f"    {loc}")
        for a, b in runs[:6]:
            print(f"        run x {a:4d}→{b:4d}  w={b - a + 1:4d}  ({pct(a, W)}cqw → {pct(b, W)}cqw)")
        gaps = [runs[i + 1][0] - runs[i][1] for i in range(len(runs) - 1)]
        if gaps:
            print(f"        gaps: {', '.join(str(g) for g in gaps[:6])}")
    if len(bands) > 14:
        print(f"    … {len(bands) - 14} more rows")
    mid = blocks(px, W, H, int(H * 0.10), int(H * 0.88), bg)
    if mid:
        x0, y0, x1, y1 = mid
        bw, bh = x1 - x0 + 1, y1 - y0 + 1
        print("  central block (plate / panel / image):")
        print(f"    x {x0}→{x1} (w={bw}, {pct(bw, W)}cqw)   y {y0}→{y1} (h={bh})")
        print(f"    centre x={(x0 + x1) // 2} ({pct((x0 + x1) // 2, W)}%)  y={(y0 + y1) // 2} ({pct((y0 + y1) // 2, H)}%)   aspect={bw / bh:.3f}")

def main():
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    slugs = (
        sorted(p.stem for p in REFS.glob("*.jpg")) if args[0] == "--all" else args
    )
    if not slugs:
        sys.exit("no references found under refs/works/ — run `pnpm scrape:works` first")
    for s in slugs:
        report(s)

if __name__ == "__main__":
    main()
