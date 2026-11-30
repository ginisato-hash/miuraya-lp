# MIURAYA — A/B visual redesign / implementation handoff
Owner request: 2026-11-30 JST. Base: `4bce7efd64b06f0aadf2ee605773986753a4bd4c` (main at investigation).
Target: the existing miuraya-lp v1, not a new website or the previously abandoned v2. The existing implementer is the sole writer after handoff.

## 1. Reference and design intent
- A: Glocally Hotel TATEYA, MONBRAN — https://muuuuu.org/industry/trip/22677.html ; https://www.glctateya.com/ ; https://mont.jp/works/5159/
  - Local hub, town-centered narrative, bold Japanese typography, deliberately contrasting fields, playful geometry, approachable reservation links. Reference uses vivid illustration and color; our version replaces that proprietary artwork with the verified existing exterior photo and independent graphic shapes, and uses paper, deep blue/green, brick red and ochre. Not a generic luxury hotel.
- B: 宿-SHUKU-, sunaba — https://muuuuu.org/industry/trip/19291.html ; https://shuku-kokon.com/ ; https://sunaba-design.com/%E5%AE%BF-shuku-web/
  - Existing buildings, historical memory, restraint, slow editorial rhythm, photographs with space, precise thin rules, straight edges. Use the existing local Shippori Mincho, not new remote font dependencies. Ink/slate and warm off-white; no gratuitous high-end styling.
- Use each reference independently. Never mix A/B. Study the real desktop and mobile sites with screenshots before visual refinement. No copied third-party logo, illustration, source code, text, custom font, photograph, or copyrighted exact composition. No representation of an exact 100% pixel clone. The goal is equivalent quality of hierarchy, typography, spacing and composition in the actual Miuraya content.

## 2. Code already prepared
- `components/DesignTheme/DesignTheme.module.scss`: full responsive visual layer, shared accessibility, all 16 sections plus header/footer, two independent design token sets.
- `components/DesignTheme/theme.ts`: static build-time theme switch. No new packages; original by default, fail closed for invalid values.
- `app/(ja)/layout.tsx`, `app/en/layout.tsx`: additive import and root class only; all metadata, structured data, AppShell and locales remain unchanged.
- `scripts/build-design-previews.sh`: clean disposable worktree, dependency install, lint/typecheck/build, three static output directories, parity gate.
- `scripts/verify-design-parity.py`: compare JA/EN text nodes, tags/IDs/ARIA, image src/alt/dimensions, anchors, title/SEO/JSON-LD and bytes of existing public assets.

### Component scope
Keep the exact existing 16 sections in the original DOM sequence: Hero, Facts, Philosophy, About, Architecture, TownView, Onsen, Rooms, CommonSpace, Bar, Amenities, StayStyle, Precautions, Access, Reservation, Contact. Preserve the actual AppShell/Header/Footer. All existing copy from lib/i18n/ja.ts and en.ts, data, image and logo files, anchor IDs, links, metadata, language switch behavior, mailto and copy button are protected. No replacements or invented text. The original 7 rooms (2 single / 4 twin / 1 triple), external bathing, shared shower/toilet, self check-in/out, heating/no AC, sound, yukata and seasonal opening notice must be equally legible in each version. Existing OTA links (Jalan/Booking.com) and email contact are not changed. Do not create direct booking, inventory or payment engines. Guest Portal/check-in QR, Beds24, SwitchBot, DNS and unrelated systems out of scope. Read CLAUDE.md; do not modify it.

## 3. Execute in one pass
1. Fetch remote, identify current actual implementation/branch and dirty worktrees; never destroy, reset or overwrite active work. Verify main is still compatible with the recorded base; if advanced, review diff and integrate without losing newer changes. Use a new disposable worktree from the review branch. This branch already contains code; do not rewrite the site from scratch.
2. Run `bash scripts/build-design-previews.sh`. Fix styling/compiler/test issues in this review branch only. The script exports original, A, B to separate temporary directories. If Next type generation is required use the project's existing toolchain. Do not mutate dependencies except with explicit justification; no new UI libraries.
3. Start each static preview with the commands printed by the script. Use identical current content/photos. Validate both / and /en/ at 1440x900, 1024x768, 768x1024, 390x844, 360x800. Capture viewport and full-page PNGs (A/B x JA/EN x widths). Compare first view, each section, heading hierarchy, body rhythm, photograph sizing, logo, facts, caution, room table, reservation/footer. Examine actual references in browser and correct the current draft's CSS where necessary. Maintain independent A/B visual systems.
4. Browser tests: no horizontal overflow or clipping; all images load with original alt; heading/anchor navigation, keyboard focus, mobile menu opening/closing, Escape and focus trap, language switch with hash, accessible links/controls, email copy (mock clipboard if needed), exact mailto, OTA link targets; do NOT complete a booking or send an email. Check prefers-reduced-motion and without JS content. Ensure header actions and mobile dialog remain usable. No blanket hiding content. Test contrast WCAG AA including small captions and cautions. Preserve photos' original aspect, no cropped important subject; no filters that misrepresent real facilities.
5. Check `git diff --name-status 4bce7efd64b06f0aadf2ee605773986753a4bd4c...HEAD`. On the initial branch only two layouts and new DesignTheme/scripts/docs should change. If base advances, distinguish unrelated upstream work. Protect data, copy, photos, original section logic, current static export and URL. Verify no public asset deletion/change and no new dependencies. Run parity again after every visual fix. For newly discovered assets/routes expand parity check rather than ignoring them.
6. Report final commit, typecheck/lint/build results per mode, parity evidence, browser checks, screenshot links, exact preview URLs. Provide the two independently accessible preview versions (local review URLs or controlled noindex preview hosting only). Do not change production settings or deploy to production yet. No merge/main changes until A/B owner selection. The missing/invalid theme must never silently publish a proposed design.

## 4. Acceptance gates
- Both A and B actually rendered on all required widths, with no false claims of exact match.
- Every fact, image and linked function matches the baseline 100%; no loss of JA/EN content, metadata, photo bytes, booking links, original accessibility.
- Distinct layout and typographic character in each theme; no generic stock images, generic cards covering caution, fake prices, added facilities, or deceptive luxury claims.
- No unresolved errors or screenshot/interaction failures; original mode remains unchanged.
- Owner only selects design after comparing previews. Until then do not merge or deploy production.

## 5. Initial author verification boundary
Repository main, section component code, translation dictionaries and key SCSS/links were read through GitHub. The code was written against this source. Full repository clone, local Next build, browser screenshots of both candidates and pixel-level comparison were not possible in the authoring environment. This is a working-source draft, not an already tested production release. The implementer must perform the complete verification above and fix failures in a single pass.
