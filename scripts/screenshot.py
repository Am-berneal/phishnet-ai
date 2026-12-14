import time
from playwright.sync_api import sync_playwright

PAGES = [
    ("dashboard", "/dashboard", 1440, 960),
    ("audit", "/audit", 1440, 960),
    ("verdict-detail", "/verdict/1", 1440, 1100),
    ("trust-metrics", "/trust-metrics", 1440, 1000),
    ("settings", "/settings", 1440, 1000),
]

EXTENSION_PAGES = [
    ("extension-verdict", "/extension/verdict", 400),
    ("extension-history", "/extension/history", 400),
]

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--no-sandbox"])
    for name, path, w, h in PAGES:
        page = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=2)
        page.goto(f"http://localhost:3000{path}", wait_until="networkidle")
        time.sleep(1.2)  # let entrance animations settle
        page.screenshot(path=f"public/screenshots/{name}.png")
        page.close()
        print(f"saved {name}")

    for name, path, w in EXTENSION_PAGES:
        page = browser.new_page(viewport={"width": w, "height": 1400}, device_scale_factor=2)
        page.goto(f"http://localhost:3000{path}", wait_until="networkidle")
        time.sleep(1.2)
        card = page.query_selector("body > div > div")
        if card:
            box = card.bounding_box()
            page.screenshot(
                path=f"public/screenshots/{name}.png",
                clip={"x": 0, "y": 0, "width": w, "height": min(box["height"] + box["y"] + 24, 1400)},
            )
        else:
            page.screenshot(path=f"public/screenshots/{name}.png")
        page.close()
        print(f"saved {name}")
    browser.close()
