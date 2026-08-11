# TinyWow risk decisions

These decisions resolve the sitemap entries previously marked `review`. Excluded entries are intentionally not given indexable landing pages: publishing a page for a rejected query would create thin or misleading search inventory and could imply that the unavailable behavior is supported.

| TinyWow intent | Decision | Product reason |
| --- | --- | --- |
| Image watermark removal | Exclude | A watermark-specific workflow facilitates removal of ownership and rights-management marks. The general image text editor is limited to authorized editing and is not positioned around watermark removal. |
| PDF watermark removal | Exclude | The feature can remove ownership, licensing, or rights-management notices. VCMStore supports adding watermarks, not removing them. |
| Facebook video downloader | Exclude | Copyright, authorization, platform-terms, and technical-circumvention risk; users can upload files they already possess. |
| Instagram video downloader | Exclude | Copyright, authorization, platform-terms, and technical-circumvention risk; users can upload files they already possess. |
| TikTok video downloader | Exclude | Copyright, authorization, platform-terms, and technical-circumvention risk; users can upload files they already possess. |
| X/Twitter video downloader | Exclude | Copyright, authorization, platform-terms, and technical-circumvention risk; users can upload files they already possess. |
| AI-authorship detector | Exclude | Text-only detection is insufficiently reliable for decisions about students, workers, writers, or platform users and can create harmful false positives. |
| Bill of sale generator | Exclude | Requirements vary by jurisdiction, asset, title, disclosures, taxes, witnesses, notarization, and transaction facts. |
| NDA generator | Exclude | Scope, consideration, remedies, duration, protected information, and enforceability require context-specific legal judgment. |
| Privacy policy generator | Exclude | A defensible policy must reflect actual data flows, vendors, jurisdictions, user groups, retention, consent, and sector obligations. |
| Purchase agreement generator | Exclude | Transaction structure, disclosures, diligence, remedies, risk allocation, signatures, and governing law require tailored legal review. |

The authoritative per-route wording is also stored in `scripts/buildTinywowInventory.mjs`, which regenerates `docs/tinywow-tool-inventory.csv`.
