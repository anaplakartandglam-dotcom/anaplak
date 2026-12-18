import json
from playwright.sync_api import sync_playwright

slugs = [s.strip() for s in open('.slugs.txt', encoding='utf-8') if s.strip()]
results = []
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    ctx = browser.new_context(viewport={"width": 1366, "height": 768})
    page = ctx.new_page()
    for slug in slugs:
        msgs = []
        page.on("console", lambda m: msgs.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None)
        page.on("pageerror", lambda e: msgs.append(f"pageerror: {e}"))
        resp = page.goto(f"http://localhost:3010/blogs/{slug}", wait_until="load", timeout=180000)
        page.wait_for_timeout(700)
        overlay = page.evaluate("""() => {
          const text = document.body.innerText || '';
          return {
            nextError: text.includes('Application error') || text.includes('Unhandled Runtime Error') || !!document.querySelector('nextjs-portal')?.shadowRoot?.innerHTML?.includes('error'),
            title: document.title,
            h1: document.querySelector('h1')?.textContent?.trim() || null,
            imgs: [...document.images].filter(i => !(i.complete && i.naturalWidth > 0)).length,
          };
        }""")
        results.append({"slug": slug, "status": resp.status if resp else None, "overlay": overlay, "messages": msgs})
        msgs.clear()
    ctx.close(); browser.close()

print(json.dumps(results, indent=2))
