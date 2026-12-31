#!/usr/bin/env python3
"""Deterministic desktop baseline/compare: reduced-motion renders are stable across runs."""
import sys, os
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops

PORT = 3100
URL = f"http://localhost:{PORT}/"
OUT = "/tmp/audit"

mode = sys.argv[1] if len(sys.argv) > 1 else "capture"  # capture | compare
VIEWPORTS = [("d1280", 1280, 800), ("d1440", 1440, 900)]

def shoot(b):
    paths = []
    for name, w, h in VIEWPORTS:
        ctx = b.new_context(viewport={"width": w, "height": h}, reduced_motion="reduce")
        pg = ctx.new_page()
        pg.goto(URL, wait_until="networkidle")
        pg.wait_for_timeout(2500)
        p = f"{OUT}/{name}-baseline.png"
        pg.screenshot(path=p, full_page=True)
        paths.append((name, p))
        ctx.close()
    return paths

with sync_playwright() as p:
    b = p.chromium.launch()
    paths = shoot(b)
    b.close()

if mode == "capture":
    for n, p in paths:
        print("captured", n, p)
else:
    for name, p in paths:
        base = Image.open(f"{OUT}/{name}-baseline.png").convert("RGB")
        cur = Image.open(p).convert("RGB")
        if base.size != cur.size:
            print(f"[{name}] SIZE DIFFERS: {base.size} vs {cur.size}")
            continue
        diff = ImageChops.difference(base, cur)
        bbox = diff.getbbox()
        hist = diff.convert("L").histogram()
        non_zero = sum(hist[1:])  # pixels with any channel diff >= 1
        total = base.size[0] * base.size[1]
        pct = 100.0 * non_zero / total
        print(f"[{name}] diff pixels: {non_zero}/{total} ({pct:.4f}%)  bbox={bbox}")
        if bbox:
            # locate diff region in page coords
            print(f"   region x:{bbox[0]}-{bbox[2]}  y:{bbox[1]}-{bbox[3]}")
