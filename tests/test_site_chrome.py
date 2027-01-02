"""Offline smoke tests for the GitHub Pages layout. Requires Playwright + Chromium."""
import json
import os
from datetime import date
import re
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
BASE = "https://akasha.test/Akasha_app/"
PAGES = ("index", "docs", "plugins", "skills", "compare", "releases", "privacy", "404")


def static_site(route):
    url = route.request.url
    if not url.startswith(BASE):
        # No third party network requests or credentials.
        route.abort()
        return
    relative = urlsplit(url).path.removeprefix("/Akasha_app/")
    if relative == "missing/nested/page":
        route.fulfill(status=404, path=ROOT / "404.html")
        return
    path = (ROOT / relative).resolve()
    if not path.is_relative_to(ROOT) or not path.is_file():
        route.fulfill(status=404, body="Not found")
        return
    route.fulfill(path=path)


def switch(page, lang):
    page.get_by_role("button", name={"en": "English", "fr": "Français"}[lang], exact=True).click()
    expect(page.locator("html")).to_have_attribute("lang", lang)
    expect(page.locator('.language-switch [aria-pressed="true"]')).to_have_text(lang.upper())


def check_zoom(page, count):
    buttons = page.locator(".screenshot-trigger")
    expect(buttons).to_have_count(count)
    modal = page.locator("dialog.screenshot-preview")
    for idx in range(count):
        trigger = buttons.nth(idx)
        trigger.press("Enter")
        expect(modal).to_be_visible()
        expect(modal.get_by_role("button", name="Fermer")).to_be_focused()
        expect(modal.locator("img")).to_have_attribute("src", trigger.locator("img").evaluate("img => img.src"))
        modal.locator("img").evaluate("img => img.decode()")
        assert modal.locator("img").evaluate("img => img.naturalWidth > 0")
        page.keyboard.press("Escape")
        expect(modal).not_to_be_visible()
        expect(trigger).to_be_focused()
    buttons.first.click()
    page.mouse.click(1, 1)
    expect(modal).not_to_be_visible()
    buttons.last.press("Space")
    modal.get_by_role("button", name="Fermer").click()
    expect(buttons.last).to_be_focused()


def smoke(browser, width):
    page = browser.new_page(viewport={"width": width, "height": 850}, locale="en-US",
                            timezone_id="America/Los_Angeles")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("**/*", static_site)
    for name in PAGES:
        relative = "missing/nested/page" if name == "404" else name + ".html"
        page.goto(BASE + relative + "?lang=fr&keep=1")
        assert not errors, (name, errors)
        expect(page.locator("html")).to_have_attribute("lang", "fr")
        if name != "privacy":
            expect(page.locator(".nav-links a").first).to_have_text("Accueil")
            assert page.locator(".nav-inner").evaluate("el => el.scrollWidth <= el.clientWidth"), (name, width)
            if width <= 540:
                page.locator(".hamburger").click()
                expect(page.locator(".mobile-menu")).to_be_visible()
                expect(page.locator(".hamburger")).to_have_attribute("aria-expanded", "true")
                page.keyboard.press("Escape")
                expect(page.locator(".hamburger")).to_have_attribute("aria-expanded", "false")
                expect(page.locator(".mobile-menu")).not_to_be_visible()
        if name == "index":
            title = page.locator(".hero-title .gradient-text")
            expect(title).to_have_text("Akasha")
            # With transparent text fill a missing gradient makes the name invisible.
            assert title.evaluate("el => getComputedStyle(el).backgroundImage !== 'none'")
            expect(page.locator(".hero-title")).to_contain_text("Votre assistant")
        if name in ("index", "docs"):
            check_zoom(page, 2 if name == "index" else 4)
        if name == "docs":
            expect(page).to_have_title("Documentation d’Akasha")
            expect(page.locator(".docs-nav-title").first).to_have_text("Premiers pas")
            page.locator('.docs-sidebar [data-target="installation"]').click()
            expect(page.locator("#installation")).to_be_visible()
        if name == "releases":
            latest = json.loads((ROOT / "api/latest.json").read_text(encoding="utf-8"))
            prefix = f"https://github.com/azerothl/Akasha_app/releases/download/{latest['version']}/"
            assets = page.locator(".release-asset-btn")
            expect(assets.first).to_have_attribute("href", re.compile("^" + re.escape(prefix)))
            urls = assets.evaluate_all("links => links.map(link => link.href)")
            assert len(urls) == len(set(urls))
            assert prefix + "akasha-ui-macos.zip" not in urls
            for arch in ("x86_64", "aarch64"):
                assert prefix + f"akasha-ui-macos-{arch}.zip" in urls
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            release = date.fromisoformat(latest["release_date"])
            expect(page.locator(".release-date").first).to_contain_text(f"{release:%B} {release.day}, {release.year}")
        if name == "skills":
            expect(page.locator("#skill-search")).to_have_attribute("placeholder", "Rechercher une compétence…")
            expect(page.locator(".skill-card .skill-desc").first).to_be_attached()
            page.locator("#skill-search").fill("calculator")
            expect(page.locator(".skill-copy-prompt").first).to_have_attribute(
                "data-prompt", re.compile(r"^/skills install https://.+/calculator/SKILL[.]md$")
            )
        switch(page, "en")
        assert parse_qs(urlsplit(page.url).query) == {"keep": ["1"], "lang": ["en"]}
        if name == "docs":
            expect(page).to_have_title("Documentation — Akasha")
            assert urlsplit(page.url).fragment == "installation"
            expect(page.locator("#installation")).to_be_visible()
        if name == "index":
            expect(page.locator(".hero-title")).to_contain_text("Your local AI assistant")
        if name != "privacy":
            expect(page.locator(".nav-links a").first).to_have_text("Home")
        assert page.evaluate("localStorage.getItem('akasha.lang')") == "en"
        assert not page.locator('a[href^="https://github.com/"][href*="lang="]').count()
    switch(page, "fr")
    page.goto(BASE + "plugins.html?lang=unsupported")
    expect(page.locator("html")).to_have_attribute("lang", "fr")
    assert not errors, errors
    page.close()


def blocked_storage(browser):
    page = browser.new_page(locale="fr-CA")
    page.route("**/*", static_site)
    page.add_init_script("Object.defineProperty(window, 'localStorage', {get() { throw new Error('blocked'); }});")
    page.goto(BASE + "index.html")
    expect(page.locator("html")).to_have_attribute("lang", "fr")
    switch(page, "en")
    page.locator('.nav-links a[href^="docs.html"]').click()
    expect(page.locator("html")).to_have_attribute("lang", "en")
    switch(page, "fr")
    page.locator('.nav-links a[href^="index.html"]').click()
    expect(page.locator("html")).to_have_attribute("lang", "fr")
    page.goto(BASE + "releases.html?lang=en#downloads")
    page.get_by_role("link", name="CUDA build").first.click()
    expect(page.locator("#installation-cuda")).to_be_visible()
    expect(page.locator("html")).to_have_attribute("lang", "en")
    expect(page.locator('.docs-sidebar [data-target="installation"]')).to_have_class(re.compile(r"\bactive\b"))
    switch(page, "fr")
    assert urlsplit(page.url).fragment == "installation-cuda"
    expect(page.locator("#installation-cuda")).to_be_visible()
    page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        try:
            for width in (1280, 320):
                smoke(browser, width)
            blocked_storage(browser)
        finally:
            browser.close()
    print("Site chrome checks passed")
