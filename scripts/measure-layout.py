#!/usr/bin/env python3
"""Precise geometric measurement of suspect elements at tablet/mobile widths."""
import json, sys
from playwright.sync_api import sync_playwright

PORT = 3100
URL = f"http://localhost:{PORT}/"
device = sys.argv[1] if len(sys.argv) > 1 else "all"

VIEWPORTS = {"tablet": (768, 1024), "mobile": (390, 844), "mobile-s": (360, 780), "mobile-xs": (320, 700)}

JS = r"""
() => {
  const out = {};
  const g = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {w: Math.round(r.width), h: Math.round(r.height), left: Math.round(r.left), right: Math.round(r.right), top: Math.round(r.top + scrollY),
            fontSize: cs.fontSize, display: cs.display, gridCols: cs.gridTemplateColumns, pos: cs.position};
  };
  out.vw = window.innerWidth;
  out.header = g('.site-header');
  out.headerPill = g('.header-pill');
  out.navToggle = g('.nav-toggle');
  out.heroContent = g('.hero-content');
  out.heroGrid = g('.hero-grid');
  out.heroSide = g('.hero-side');
  out.heroPortrait = g('.hero-portrait');
  out.heroChip = g('.hero-chip');
  out.heroFloat = g('.hero-float');
  out.heroTitle = g('.hero-title');
  out.heroLead = g('.hero-lead');
  out.heroActions = g('.hero-actions');
  out.heroBtn = g('.hero-actions .btn');
  // what forces hero overflow: find children wider than parent
  if (out.heroContent) {
    const hc = document.querySelector('.hero-content');
    const wide = [];
    hc.querySelectorAll('*').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.width > out.vw - 4) wide.push({tag: el.tagName, cls: String(el.className).slice(0,40), w: Math.round(r.width)});
    });
    out.heroWideChildren = wide.slice(0, 8);
  }
  out.collageInner = g('.collage-inner');
  out.collageItems = [...document.querySelectorAll('.collage-item')].map(el => {
    const r = el.getBoundingClientRect();
    return {w: Math.round(r.width), x: Math.round(r.left), y: Math.round(r.top + scrollY)};
  });
  out.dashStats = g('.dash-stats');
  out.dashStatsCols = getComputedStyle(document.querySelector('.dash-stats') || document.body).gridTemplateColumns;
  out.dashMonths = g('.dash-months');
  out.quotesGrid = g('.quotes-grid');
  out.quoteCard = g('.quote-card');
  out.tlItem = g('.tl-item');
  out.folioCard = g('.folio-card');
  out.folioDots = g('.folio-dots') || g('.folio-progress');
  out.methodGrid = g('.method-grid');
  out.methodCols = g('.method-cols');
  out.publicGrid = g('.public-grid');
  out.footerGrid = g('.footer-grid');
  out.globeZone = g('.globe-zone');
  // section vertical gaps
  const secs = [];
  let prev = null;
  document.querySelectorAll('main > *').forEach(s => {
    const r = s.getBoundingClientRect();
    const y = r.top + scrollY;
    secs.push({id: s.id, y: Math.round(y), h: Math.round(r.height), gapBefore: prev ? Math.round(y - (prev.y + prev.h)) : 0});
    prev = {y, h: r.height};
  });
  out.sections = secs;
  // fonts of small text
  const smallest = [];
  document.querySelectorAll('main p, main li, main span, main b').forEach(el => {
    if (!el.textContent || !el.textContent.trim()) return;
    if (el.children.length > 0) return;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 11) smallest.push({t: el.textContent.trim().slice(0,30), fs});
  });
  out.smallestFonts = smallest.slice(0, 12);
  return out;
}
"""

with sync_playwright() as p:
    b = p.chromium.launch()
    for name, (w, h) in VIEWPORTS.items():
        if device != "all" and name != device:
            continue
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1)
        pg = ctx.new_page()
        pg.goto(URL, wait_until="networkidle")
        pg.wait_for_timeout(1500)
        data = pg.evaluate(JS)
        print(f"\n########## {name} {w}x{h} ##########")
        print(json.dumps(data, indent=1, ensure_ascii=False))
        ctx.close()
    b.close()
