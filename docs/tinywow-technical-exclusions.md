# TinyWow technical exclusions

These remaining sitemap intents were evaluated after all converters supported by the current VCMStore browser/server stack were implemented. They are intentionally not assigned indexable landing pages: a page that accepts a file but cannot produce the named format would be misleading and would add thin inventory to the crawl budget.

| Group | Routes | Missing capability | Supported alternative |
| --- | ---: | --- | --- |
| Kindle/Mobipocket conversion | 10 | No Calibre/Kindle parser or encoder; DRM bypass is out of scope | Unprotected EPUB-to-PDF and PDF-to-EPUB |
| EPS/PostScript input | 4 | No Ghostscript/PostScript interpreter or Inkscape vector translator | Genuine PNG-to-EPS output is supported |
| PSD-to-AI | 1 | No Adobe Illustrator AI writer; flattened pixels cannot truthfully become editable AI artwork | PSD-to-PNG, JPG, PDF, and raster-in-SVG |
| Legacy Visio VSD | 4 | No binary VSD parser or renderer | Modern text-first VSDX exports to DOCX, JPG, PDF, and PPTX |
| Outlook MSG | 1 | No compound-binary MSG parser and mail renderer | Convert/export from the source mail client before upload |
| URL screenshots/PDF | 3 | No sandboxed Chromium/headless-browser runtime | Redirect trace and technology detection remain available |
| PDF password protection | 1 | Installed PDF writer does not support standard password encryption | Known-password PDF flattening is supported for authorized files |

The authoritative route-specific wording is stored in `scripts/buildTinywowInventory.mjs` and is copied into `docs/tinywow-tool-inventory.csv` whenever the inventory is regenerated.

Technical exclusions should be revisited only when the named runtime capability is deliberately added, secured, tested against representative fixtures, and supported by the production deployment—not merely when an upload UI can be created.
