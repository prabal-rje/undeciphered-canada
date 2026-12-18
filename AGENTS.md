# Agent & Maintainer Guide (`Undeciphered.ca`)

This file sets mandatory rules for any human maintainer or AI agent working in the `undeciphered-canada` repository. `CLAUDE.md` is a symbolic link to this file.

## 1. Strict Ban on Hosting Archival Document Images

- **NEVER host, commit, copy, or embed archival document scans, microfilm frames, manuscript photographs, or cropped scan excerpts anywhere in this repository or on `undeciphered.ca`.**
- **Public domain is NOT an exception.** Do not upload or embed scans even when Crown copyright has expired, the document is centuries old, or the image is a tight crop of a few lines.
- **Link directly to the official holding archive instead.** Every cipher record must set `sourceUrl` to the official repository viewer (Library and Archives Canada, Héritage Canadiana, Archives nationales d'outre-mer, Bibliothèque et Archives nationales du Québec, Hudson's Bay Company Archives, The Huntington Library, University of Ottawa, or Internet Archive).
- **Never add image-crop fields or HTML blocks** (such as `cropImage`, `assets/crops/`, `.scan-figure`, or `.sheet-scan-fig`) to `data/dispatches.js`, `index.html`, `assets/editorial-page.css`, or `ciphers/*/index.html`.
- **Never weaken or edit out the non-hosting disclaimers** in `README.md`, `LICENSE`, `CONTRIBUTING.md`, `index.html`, `llms.txt`, `eras/*/index.html`, or `ciphers/*/index.html`. Those statements must continue to state plainly that third-party archival document scans are not hosted on this site.
- **Allowed site assets only:** existing verified Public Domain and CC0 background photographs (`assets/bg_*.jpg`), existing period plates (`assets/plate_*.jpg`), original site illustrations (`assets/illus_*.png`), favicons, and typographic social cards (`assets/og-card*.jpg`, `og/*.jpg`). Never put archival document scans inside `og/` or `assets/`.

## 2. Pre-Commit Check Against Archival Scans

Before every commit or push to `main`, verify all of the following:

1. No `assets/crops/` directory exists and no archival document scan images are staged in `git status`.
2. Zero records in `data/dispatches.js` contain `cropImage` or point to local archival scans.
3. Zero pages under `ciphers/` or `eras/` render `<img>` tags for archival scans (only the existing background plate `assets/bg_*.jpg` is allowed).
4. Every record in `data/dispatches.js` has a valid `https://` `sourceUrl` pointing to its official holding archive.
5. `README.md`, `LICENSE`, `CONTRIBUTING.md`, `index.html`, `llms.txt`, and all page footers state that third-party archival document scans are not hosted on this site.

## 3. Verification, Attribution & Publishing Rules

- **Verify every reading against the linked archive:** Check adjacent frames (`p-3` to `p+3`) before calling any cipher a first modern reading. If a contemporary clerk decode or printed clear copy exists on nearby frames, classify the record as `key_verified_glossed` and credit the archival copy clearly.
- **No fabricated plaintexts:** Every solved record must state its exact codebook, edition, shift, or substitution key. Keep uncertain or damaged tokens inside `[brackets]`.
- **Preserve community credits:** Never remove or overwrite existing community solver credits in `data/contributions.json`, `data/contributions.js`, `contributors/`, or `contribute/index.html`.
- **Public prose hygiene:** Write in clear, plain English for general readers and historians. Never mention AI models, agent workflows, OCR pipelines, or internal batch names on public pages. Avoid em dashes.
- **Site plumbing:** Keep first-party analytics (`/assets/analytics.js` and the `/ph` proxy rules in `netlify.toml`) intact across all HTML pages. Keep `CITATION.cff`, `README.md`, `index.html`, `404.html`, `llms.txt`, `llms-full.txt`, `feed.xml`, `sitemap.xml`, `eras/`, and `unsolved/` counts synchronized with `data/dispatches.js`.
- **Git safety:** Never force-push or rewrite published history on `main` without explicit approval from the repository owner.
