#!/usr/bin/env python3
"""Natural-scroll viewport captures: exactly what a user sees while scrolling."""
import sys, os, math
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw

PORT = 3100
URL = f"http://localhost:{PORT}/"
OUT = "/tmp/audit"

name, w, h = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
os.makedirs(OUT, exist_ok=True)

STEP_FRAC = 0.85  # overlap scroll steps

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1,
                        is_mobile=(w < 500), has_touch=(w < 500))
    pg = ctx.new_page()
    pg.goto(URL, wait_until="networkidle")
    pg.wait_for_timeout(1800)
    total_h = pg.evaluate("document.body.scrollHeight")
    print("page height:", total_h)
    step = int(h * STEP_FRAC)
    n = math.ceil((total_h - h) / step) + 1
    shots = []
    for i in range(n):
        y = min(i * step, total_h - h)
        pg.evaluate(f"window.scrollTo(0, {y})")
        pg.wait_for_timeout(700)
        path = f"{OUT}/{name}-scroll-{i:02d}.png"
        pg.screenshot(path=path)
        shots.append(path)
    b.close()

# montage sheets: 3 cols x 2 rows for mobile, 2x2 for tablet
COLS = 2 if w >= 700 else 3
ROWS = 2
TARGET_W = 300 if w >= 700 else 260
per = COLS * ROWS
idx = 0
s = 0
while idx < len(shots):
    batch = shots[idx:idx+per]
    imgs = []
    for f in batch:
        im = Image.open(f)
        im = im.resize((TARGET_W, int(im.height * TARGET_W / im.width)))
        imgs.append((os.path.basename(f), im))
    rows = math.ceil(len(imgs)/COLS)
    W = COLS * (TARGET_W + 6)
    Htot = sum(max(im.height for _, im in imgs[r*COLS:(r+1)*COLS]) + 16 for r in range(rows))
    sheet = Image.new("RGB", (W, Htot), "#666")
    d = ImageDraw.Draw(sheet)
    for j, (f, im) in enumerate(imgs):
        r, c = divmod(j, COLS)
        x = c * (TARGET_W + 6)
        y = sum(max(im2.height for _, im2 in imgs[rr*COLS:(rr+1)*COLS]) + 16 for rr in range(r))
        sheet.paste(im, (x, y))
        d.text((x+2, y+1), f, fill="yellow")
    sheet.save(f"{OUT}/{name}-nat-sheet-{s}.png")
    print("saved sheet", s, "cells", len(batch))
    idx += per
    s += 1
