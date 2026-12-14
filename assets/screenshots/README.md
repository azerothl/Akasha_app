# Interface screenshots

These are the v0.11.0 English examples, not screenshots of the latest release.
Keep the existing chat and active-work examples on the home page and the four
examples (chat, active work, usage, tasks) in the introduction to the docs.
Use only sample data. When refreshing from the Akasha project's Playwright
captures, update the version text, image references, dimensions, alt text and
French labels together. Check the social preview image as well.

The site enhances the existing figures with a native modal dialog when supported.
Without JavaScript the original HTML, captions and images remain in the page.

Run `python3 -m http.server 3000 --bind 127.0.0.1` from the repository root.
Open `/docs.html?lang=fr#getting-started`, switch language and open an image
with Enter. Escape or clicking outside should close it and return focus to
the same control. Test the deployed project prefix and nested 404 paths with
`python3 tests/test_site_chrome.py` (Python Playwright and Chromium required).
