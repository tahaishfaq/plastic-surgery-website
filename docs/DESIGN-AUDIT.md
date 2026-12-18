# Design audit checklist

Scope: whole Rahman Plastic Surgery site across mobile (~390), tablet (~768), and desktop (1280+).  
Date: 18 December 2026.

Legend: `[x]` done in code · `[ ]` blocked on client / external assets · `[~]` partially done

## Doable engineering fixes

- [x] Replace generic chat icons with shared WhatsApp brand icon (header, conversion bar, announcement bar, CTA, consultation paths)
- [x] Replace hardcoded hex colors with brand tokens (hero, announcement bar, buttons, back-to-top, international cards)
- [x] Darken body/muted tokens site-wide for WCAG-friendly text (`#5A514C`, `#6F5F52`)
- [x] Use darker accent text (`#806854` / `brand-primary-hover`) for small labels and eyebrows
- [x] Keep light taupe (`#A88D70`) for icons, fills, and borders only
- [x] Remove numbered journey badges (`Step 01`) and international service numbers (`01`–`07`)
- [x] Improve before/after category tabs for mobile horizontal scroll (snap + touch overscroll)
- [x] Stop tripling procedure carousel slides; rely on Embla `loop` for cleaner a11y
- [x] Point Open Graph image to `/assets/hero-clinic.png` instead of SVG placeholder
- [x] Add `scroll-padding` so in-page anchors clear sticky header and mobile conversion bar
- [x] Tighten blog article header spacing and add cover image layout
- [x] Fix Instagram reel section so vertical page scroll is not blocked
- [x] Remove `w-screen` breakout that caused page-level horizontal scroll
- [x] Update doctors teaser copy now that doctor profiles are finalized
- [x] Run lint/build verification after audit fixes

## Blocked on client / external work

- [ ] Upload diabetes reel series to YouTube (or provide a reliable public embed host) for true in-page playback
- [ ] Confirm Instagram posts stay fully public if Instagram embeds are preferred long-term
- [ ] Supply diabetes-specific blog cover art (current cover reuses consultation imagery)
- [ ] Medical review and finalize every MDX blog (`isFinalized: true`, remove VERIFY notes)
- [ ] Finalize legal pages (privacy, medical disclaimer, terms) and remove placeholder notes
- [ ] Confirm consented before/after photography and captions for launch
- [ ] Confirm production `NEXT_PUBLIC_SITE_URL` and email/SMTP env for consultation delivery
- [ ] Final visual QA sign-off at 390 / 768 / 1280 / 1440 by clinic stakeholders

## Manual QA still recommended

- [ ] Keyboard pass: header, mobile menu, before/after tabs, carousels, consultation form
- [ ] Screen-reader spot check of primary CTAs and form errors
- [ ] Image warning check in Next.js build output for missing sizes/priority issues
- [ ] Confirm WhatsApp deep links and all three branch map links on a real phone

## Color tokens after audit

| Token | Value | Use |
| --- | --- | --- |
| `--color-ink` | `#2B231E` | Headings |
| `--color-body` | `#5A514C` | Body copy |
| `--color-muted` | `#6F5F52` | Meta / secondary text |
| `--color-primary` | `#A88D70` | Icons, fills, borders |
| `--color-primary-hover` | `#806854` | Small labels, links, hover text |
| `--color-paper` | `#F8F2EB` | Paper surfaces |
| `--color-white` | `#FFFDFB` | White surfaces |
