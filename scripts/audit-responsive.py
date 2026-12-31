#!/usr/bin/env python3
"""Responsive audit: screenshots + horizontal overflow + wide-element detection."""
import sys, os, json
from playwright.sync_api import sync_playwright

PORT = 3100
URL = f"http://localhost:{PORT}/"
OUT = "/tmp/audit"
os.makedirs(OUT, exist_ok=True)

VIEWPORTS = [
    ("tablet", 768, 1024),
    ("mobile", 390, 844),
    ("mobile-s", 360, 780),
]

DETECT_JS = """
() => {
  const vw = window.innerWidth;
  const issues = [];
  const docW = document.documentElement.scrollWidth;
  if (docW > vw + 1) issues.push(`PAGE horizontal overflow: scrollWidth=${docW} vw=${vw}`);
  const all = document.querySelectorAll('body *');
  const seen = new Set();
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    // element extends beyond right edge of viewport (visible overflow)
    if (r.right > vw + 8 && r.width > 20) {
      const cls = (el.className && typeof el.className === 'string') ? el.className.split(' ').slice(0,3).join('.') : '';
      const key = el.tagName + '.' + cls;
      if (!seen.has(key)) {
        seen.add(key);
        issues.push(`WIDE ${key} right=${Math.round(r.right)} w=${Math.round(r.width)} top=${Math.round(r.top + window.scrollY)}`);
      }
    }
  }
  // tiny fonts
  const tiny = [];
  for (const el of all) {
    if (!el.innerText || !el.innerText.trim()) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize);
    if (fs < 10) tiny.push(`${el.tagName}.${(typeof el.className==='string'?el.className.split(' ').slice(0,2).join('.'):'')} fs=${fs}`);
  }
  return issues.slice(0, 60);
}
"""

SECTIONS_JS = """
() => {
  const secs = [];
  document.querySelectorAll('header, main > *, footer').forEach((s) => {
    const r = s.getBoundingClientRect();
    secs.push({id: s.id || s.tagName.toLowerCase(), y: Math.round(r.top + scrollY), h: Math.round(r.height)});
  });
  return secs;
}
"""

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        report = {}
        for name, w, h in VIEWPORTS:
            ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1)
            pg = ctx.new_page()
            pg.goto(URL, wait_until="networkidle")
            pg.wait_for_timeout(2500)
            # scroll to bottom to trigger reveals/lazy, then back
            pg.evaluate("async () => { const H = document.body.scrollHeight; for (let y=0; y<H; y+=600) { window.scrollTo(0,y); await new Promise(r=>setTimeout(r,60)); } }")
            pg.wait_for_timeout(800)
            pg.evaluate("window.scrollTo(0,0)")
            pg.wait_for_timeout(600)
            issues = pg.evaluate(DETECT_JS)
            sections = pg.evaluate(SECTIONS_JS)
            pg.screenshot(path=f"{OUT}/{name}-full.png", full_page=True)
            report[name] = {"viewport": [w, h], "issues": issues, "sections": sections}
            ctx.close()
        browser.close()
    print(json.dumps(report, indent=1, ensure_ascii=False))

if __name__ == "__main__":
    run()
