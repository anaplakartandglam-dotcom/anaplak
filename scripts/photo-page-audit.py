import json
import os
import re
import sys
import time
import urllib.request
from collections import defaultdict
from pathlib import Path
from urllib.parse import urljoin, urlparse

from playwright.sync_api import sync_playwright

BASE = "http://localhost:3100"
OUT = Path(os.environ.get("PHOTO_AUDIT_OUT", r"C:\Users\Albin\AppData\Local\Temp\anaplak-photo-audit"))
SHOTS = OUT / "screenshots"
OUT.mkdir(parents=True, exist_ok=True)
SHOTS.mkdir(parents=True, exist_ok=True)

EXTRACT_JS = """
() => {
  const imgs = Array.from(document.querySelectorAll('img')).map((img) => {
    const r = img.getBoundingClientRect();
    const cs = getComputedStyle(img);
    let section = img.closest('section, article, header, footer, main, [role="dialog"]');
    let sectionHeading = '';
    if (section) {
      const h = section.querySelector('h1,h2,h3');
      sectionHeading = h ? (h.innerText || '').trim().slice(0, 100) : '';
    }
    return {
      src: img.currentSrc || img.src || '',
      attrSrc: img.getAttribute('src') || '',
      alt: img.getAttribute('alt'),
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      complete: img.complete,
      renderedWidth: Math.round(r.width),
      renderedHeight: Math.round(r.height),
      x: Math.round(r.x),
      y: Math.round(r.y + window.scrollY),
      visible: r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden',
      objectFit: cs.objectFit,
      objectPosition: cs.objectPosition,
      loading: img.getAttribute('loading') || '',
      section: img.closest('section')?.id || img.closest('section')?.className?.toString().slice(0, 80) || sectionHeading,
      sectionHeading,
    };
  }).filter((x) => x.src || x.attrSrc);

  const bgImages = [];
  for (const el of document.querySelectorAll('*')) {
    const bg = getComputedStyle(el).backgroundImage;
    if (bg && bg !== 'none' && bg.includes('url(')) {
      const m = bg.match(/url\\(["']?([^"')]+)["']?\\)/);
      if (m) bgImages.push({ src: m[1], tag: el.tagName, cls: (el.className || '').toString().slice(0, 80) });
    }
  }

  const doc = document.documentElement;
  return {
    title: document.title,
    h1: document.querySelector('h1')?.innerText?.trim() || '',
    images: imgs,
    bgImages,
    overflowX: doc.scrollWidth > window.innerWidth + 1,
    scrollWidth: doc.scrollWidth,
    innerWidth: window.innerWidth,
    bodyHeight: doc.scrollHeight,
  };
}
"""


def normalize(url: str) -> str:
    if not url:
        return ""
    if url.startswith("data:"):
        return url
    p = urlparse(url)
    path = p.path
    return path


def fetch_sitemap():
    with urllib.request.urlopen(BASE + "/sitemap.xml", timeout=20) as r:
        xml = r.read().decode("utf-8", "ignore")
    locs = re.findall(r"<loc>(.*?)</loc>", xml)
    return [urlparse(u).path or "/" for u in locs]


def crawl(p, viewport, name, routes, shots=True):
    browser = p.chromium.launch(headless=True)
    ctx = browser.new_context(viewport=viewport, device_scale_factor=1)
    ctx.set_default_timeout(15000)

    def route_handler(route):
        u = route.request.url
        if u.startswith(BASE) or u.startswith("data:") or u.startswith("blob:"):
            route.continue_()
        else:
            route.abort()

    ctx.route("**/*", route_handler)
    page = ctx.new_page()
    page.set_default_timeout(15000)
    results = []
    discovered = set()
    for i, route in enumerate(routes, 1):
        t_route = time.time()
        url = BASE + route
        rec = {
            "route": route,
            "viewport": name,
            "status": None,
            "errors": [],
            "consoleErrors": [],
            "failedRequests": [],
            "imageResponses": [],
            "overflowX": False,
            "images": [],
            "bgImages": [],
            "h1": "",
            "title": "",
        }

        def on_console(msg):
            if msg.type == "error":
                rec["consoleErrors"].append(msg.text[:300])

        def on_response(resp):
            if resp.request.resource_type == "image":
                rec["imageResponses"].append({"url": resp.url, "status": resp.status})

        def on_requestfailed(req):
            if req.resource_type in ("image", "document"):
                rec["failedRequests"].append({"url": req.url, "error": req.failure})

        page.on("console", on_console)
        page.on("response", on_response)
        page.on("requestfailed", on_requestfailed)
        try:
            resp = page.goto(url, wait_until="domcontentloaded", timeout=15000)
            rec["status"] = resp.status if resp else None
            try:
                page.wait_for_load_state("networkidle", timeout=6000)
            except Exception:
                pass
            # scroll to bottom in steps to trigger lazy images
            page.evaluate(
                """async () => {
                  const step = Math.max(300, Math.floor(window.innerHeight * 0.8));
                  for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
                    window.scrollTo(0, y);
                    await new Promise(r => setTimeout(r, 60));
                  }
                  window.scrollTo(0, document.documentElement.scrollHeight);
                  await new Promise(r => setTimeout(r, 300));
                  window.scrollTo(0, 0);
                }"""
            )
            try:
                page.wait_for_function(
                    "() => Array.from(document.images).every(i => i.complete || i.loading === 'lazy')",
                    timeout=5000,
                )
            except Exception:
                pass
            page.wait_for_timeout(500)
            info = page.evaluate(EXTRACT_JS)
            rec.update(info)
            # internal links discovery
            links = page.evaluate(
                "() => Array.from(document.querySelectorAll('a[href]')).map(a => a.getAttribute('href'))"
            )
            for href in links:
                if not href:
                    continue
                full = urljoin(url, href)
                if not full.startswith(BASE):
                    continue
                pp = urlparse(full)
                if pp.path and not re.search(r"\.(png|jpg|jpeg|webp|svg|pdf|xml|txt|ico|mp4)$", pp.path, re.I):
                    discovered.add(pp.path)
            if shots:
                fname = (route.strip("/") or "home").replace("/", "__")
                try:
                    page.screenshot(
                        path=str(SHOTS / f"{name}__{fname}.jpg"),
                        full_page=True,
                        type="jpeg",
                        quality=55,
                        timeout=8000,
                        animations="disabled",
                        caret="hide",
                    )
                except Exception as e:
                    rec["errors"].append("screenshot: " + repr(e)[:200])
        except Exception as e:
            rec["errors"].append(repr(e)[:400])
        finally:
            page.remove_listener("console", on_console)
            page.remove_listener("response", on_response)
            page.remove_listener("requestfailed", on_requestfailed)
        results.append(rec)
        dt = time.time() - t_route
        if i % 5 == 0 or i == len(routes) or dt > 5 or rec["errors"]:
            print(f"[{name}] {i}/{len(routes)} {route} imgs={len(rec['images'])} errs={len(rec['errors'])} {dt:.1f}s", flush=True)
        if i % 10 == 0:
            pc = OUT / f"crawl-{name}.json"
            pc.write_text(json.dumps(results, indent=1), encoding="utf-8")
    browser.close()
    return results, sorted(discovered)


def main():
    sitemap_routes = fetch_sitemap()
    print("Sitemap routes:", len(sitemap_routes))
    with sync_playwright() as p:
        t0 = time.time()
        desktop, discovered = crawl(p, {"width": 1440, "height": 900}, "desktop", sitemap_routes)
        extra = sorted(set(discovered) - set(sitemap_routes))
        print("Discovered extra routes:", extra)
        # Crawl any extra routes not in sitemap, desktop only (then include in mobile too)
        if extra:
            extra_res, _ = crawl(p, {"width": 1440, "height": 900}, "desktop", extra)
            desktop.extend(extra_res)
        all_routes = sitemap_routes + extra
        mobile, _ = crawl(p, {"width": 390, "height": 844}, "mobile", all_routes, shots=False)
        print(f"Done in {time.time() - t0:.1f}s")

    payload = {
        "base": BASE,
        "sitemapRoutes": sitemap_routes,
        "extraRoutes": extra,
        "desktop": desktop,
        "mobile": mobile,
    }
    (OUT / "crawl.json").write_text(json.dumps(payload, indent=1), encoding="utf-8")
    print("Wrote", OUT / "crawl.json")


if __name__ == "__main__":
    main()
