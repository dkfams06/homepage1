---
name: homepage-design-system
description: Apply the LIAN plastic-surgery website's design system. Use for any UI, UX, page, component, responsive layout, interaction, content presentation, accessibility, or visual review task in this repository. Korean clinic information layout on warm cream with a dark-brown emphasis, Nanum Barun Gothic with Oswald English section labels on the Montage type scale, one brand brown (#5A4636) as the accent, fixed consultation rail and bar, every section backed by a verifiable fact, token-only values, and locale-aware implementation.
---

# Homepage Design System

Keep every page on the same tokens and patterns. The Design rules in `AGENTS.md` are the source of truth; this skill explains how to apply them.

## Workflow

1. Read the Design rules in `AGENTS.md`.
2. Read `references/design-system.md` for token values, the type scale, component recipes, elevation and radius levels, the iteration guide, known gaps, and the review checklist. Follow its iteration guide, and never copy a pattern listed under Known gaps.
3. Read `MAIN_PAGE_PLAN.md` when the task changes information architecture, section order, content policy, SEO structure, or asset requirements.
4. Inspect `src/app/globals.css` and `src/components/ui/` before adding tokens or primitives. Reuse what exists; add a new primitive to `src/components/ui/` only when nothing fits.
5. Treat Korean, English, Simplified Chinese, and Japanese as first-class layouts. Read the locale from the route and source every user-facing string from the locale dictionary.
6. Localize every internal link. Never add a route or CTA that silently drops the current locale.
7. Check desktop, tablet, mobile, keyboard use, reduced motion, text expansion, and contrast.
8. Run `npm run check:i18n`, `npx tsc --noEmit`, `npm run lint`, and `npm run build` after code changes.

## Non-negotiable rules

- Use only theme tokens for color, type size, spacing, and radius. No hex, rgb, or arbitrary px classes in components.
- One brand color, `--color-brand` (#5A4636). One brand-filled button per section.
- Use only the Montage type tokens (`text-display1` … `text-caption2`). Do not add `leading-*` or `tracking-*` on top of them.
- Every section carries at least one verifiable fact (named doctor, address, dated notice, price list, real video). No fact, no section. Never invent numbers, durations or guarantees.
- No AI-generated people anywhere. Until real photos exist, use imagery without faces (details, hands, tools, face-cropped consultation scenes from licensed stock) and hide photo-dependent sections.
- Nanum Barun Gothic (system gothic for ja/zh) plus Oswald uppercase section labels only. No serif, script or decorative fonts, italic emphasis, tilted cards, gradients, wave dividers or decorative shadows. Motion is allowed per AGENTS.md section 5 (one-time skippable intro, one horizontal scroll section, smooth scroll, layered 2.5D on real sequences, per-section reveals), always off under prefers-reduced-motion. Numbers (01/02) only for real sequences.
- Take layout patterns from reference sites, never their logo, copy, photos, block wording, superlatives, discount pricing or stacked popups.
- Keep one H1 per page and preserve semantic heading order.
- Keep visible copy outside components in localized content dictionaries.
- Preserve `prefers-reduced-motion` behavior and keyboard access for interactive UI.
- Do not claim medical outcomes or use unverifiable numbers, testimonials, doctors, facilities, or credentials. Hide unconfirmed facts instead of showing placeholders.
- Do not install Montage or SEED component packages. Copy values and patterns only; headless behavior libraries are allowed.

## Reference

Read [references/design-system.md](references/design-system.md) for tokens, typography, components, elevation and shapes, motion, image treatment, localization, the iteration guide, known gaps, and the review checklist.
