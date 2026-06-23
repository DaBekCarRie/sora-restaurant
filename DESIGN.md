---
name: SORA Restaurant
description: A sanctuary of Japanese fine dining above the city — omakase & kaiseki experiences crafted with precision and soul.
colors:
  void-black: "#080604"
  surface-deep: "#110e0a"
  surface-lifted: "#1a1510"
  aged-gold: "#c9a96e"
  aged-gold-light: "#e8c98a"
  ink-cream: "#f0ebe0"
  stone-muted: "#7a7068"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.2rem, 5vw, 4rem)"
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: "0.05em"
  hero:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(64px, 14vw, 160px)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "0.35em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(14px, 1.2vw, 16px)"
    fontWeight: 300
    lineHeight: 1.9
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "9px"
    fontWeight: 300
    letterSpacing: "0.3em"
  caption:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 300
    letterSpacing: "0.22em"
  jp:
    fontFamily: "Noto Serif JP, serif"
    fontWeight: 300
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "32px"
  lg: "80px"
  xl: "128px"
components:
  button-cta:
    backgroundColor: "transparent"
    textColor: "{colors.aged-gold}"
    rounded: "{rounded.none}"
    padding: "16px 48px"
  button-cta-hover:
    backgroundColor: "{colors.aged-gold}"
    textColor: "{colors.void-black}"
    rounded: "{rounded.none}"
    padding: "16px 48px"
  button-nav-reserve:
    backgroundColor: "transparent"
    textColor: "{colors.aged-gold}"
    rounded: "{rounded.none}"
    padding: "8px 19px"
  portrait-card:
    backgroundColor: "{colors.surface-deep}"
    textColor: "{colors.ink-cream}"
    rounded: "{rounded.none}"
    padding: "0px"
---

# Design System: SORA Restaurant

## 1. Overview

**Creative North Star: "The Lacquerware Void"**

A perfectly finished dark surface that holds light only where it chooses. The void is not emptiness — it is discipline. Gold appears like a single candle flame in a black room: present precisely where the eye should rest, and nowhere else. Every design decision is made in service of that restraint. Surfaces recede. Type commands. Silence carries meaning.

This system refuses the easy signifiers of "Japanese fine dining" — no cherry blossom decoration, no red lacquer theatrics, no Instagram-optimised dish reveals. The aesthetic is earned through precision: a 40px hairline rule before a section label, the exact tracking of a 9px uppercase caption, the easing curve on a dish card reveal. Each micro-decision compresses into a single impression: you are somewhere that does not need to announce itself.

The experience is unhurried by design. Motion is choreographed without being theatrical. The site breathes. Text appears at the pace of a respectful explanation, not a pitch. The guest arrives already reverent.

**Key Characteristics:**
- Near-black body (#080604) as the dominant surface — almost no chroma, slightly warm to echo aged lacquerware
- Aged Gold as the sole expressive accent; it appears only on destinations the eye must reach
- Hard edges everywhere — zero border-radius. No softness; the design is precise, not gentle
- Type hierarchy built on extreme tracking contrast: display letterforms at 0.35em beside captions at 0.3em beside body text at natural spacing
- No shadows. Depth is achieved through tonal surface stepping and parallax alone
- GSAP-orchestrated choreography: every section reveal is distinct; nothing shares the same entrance

## 2. Colors: The Lacquerware Palette

A two-material system: near-black void + Aged Gold. All other roles (text, muted, surface tones) are subordinate.

### Primary

- **Aged Gold** (`#c9a96e`): The only expressive color in the system. Used on section labels, divider rules, kanji accents, nav active states, CTA borders, stat numerals, and the reservation button. Never decorative — every gold instance is a directional signal or a point of emphasis. Its rarity is the point.
- **Aged Gold Light** (`#e8c98a`): Reserved exclusively for blockquotes and chef citations — contexts where gold needs to carry warmth over legibility. Not interchangeable with Aged Gold.

### Secondary

None. The system is deliberately one-accent. Introducing a second expressive color would fracture the silence.

### Neutral

- **Void Black** (`#080604`): The dominant surface. Main background, hero overlay, footer. Almost no chroma — a warmth-tinted near-black that echoes the inside of a lacquered cabinet, not a pure RGB void.
- **Surface Deep** (`#110e0a`): One step lighter. Used for chef portrait card, experience text panels, and nav overlay after scroll. The separation from Void Black is felt more than seen.
- **Surface Lifted** (`#1a1510`): Two steps lighter. Third-tier surfaces; used sparingly to create local contrast without introducing light.
- **Ink Cream** (`#f0ebe0`): All body text, hero titles, and primary foreground elements. Warm rather than pure white — the page never feels harsh or clinical.
- **Stone Muted** (`#7a7068`): Navigation links (resting state), footer text, stat labels, captions. The warm mid-tone that reads as "present but deferential."

### Named Rules

**The One Candle Rule.** Aged Gold (`#c9a96e`) appears only where the eye must actively go: section labels, CTAs, key numerals, divider rules. It does not appear as a background fill, a gradient component, or a hover background on non-interactive elements. When everything is gold, nothing is.

**The Hex Warmth Rule.** No colors in this palette are neutral. Even Void Black carries a trace of warmth (hue ~55°). This is intentional — the palette echoes aged organic materials (lacquer, stone, washi), not digital surfaces. Do not substitute pure black (#000000) or pure white (#ffffff).

## 3. Typography

**Display Font:** Cormorant Garamond (weight 300, italic variant for taglines and quotes)
**Body Font:** Inter (weight 300 throughout)
**Script Font:** Noto Serif JP (Japanese kanji and supplementary Japanese text)

**Character:** Cormorant Garamond at weight 300 has the quality of a tool used by someone who knows how to use it — long ascenders, fine strokes, natural italics that feel like a gesture rather than a style. Inter at weight 300 is near-invisible, which is correct: body copy should not compete with the display type or the photography.

### Hierarchy

- **Hero** (Cormorant Garamond, 300, `clamp(64px, 14vw, 160px)`, line-height 1, letter-spacing 0.35em): Full-screen titles only. The extreme tracking turns letterforms into architectural elements. Used once — the SORA wordmark.
- **Display / Section Heading** (Cormorant Garamond, 300, `clamp(2.2rem, 5vw, 4rem)`, line-height 1.1, letter-spacing 0.05em): All section headings. Revealed line by line via masked overflow animation. Line length: natural (no ch cap — headings are short).
- **Subheading** (Cormorant Garamond, 300, `clamp(1.6rem, 3vw, 2.5rem)`): Experience section room headings. Same family, smaller, same tracking.
- **Body** (Inter, 300, `clamp(14px, 1.2vw, 16px)`, line-height 1.9, color ink-cream at 72% opacity): Prose paragraphs. Max line length capped at 52ch in the story section. Opacity reduction (not color shift) creates the muted-but-legible body register.
- **Caption / Nav** (Inter, 300, `10px`, letter-spacing 0.22em, uppercase): Navigation links, cuisine section hints. All-caps micro-text; the extreme tracking compensates for the small size.
- **Label** (Inter, 300, `9px`, letter-spacing 0.3em, uppercase, color Aged Gold): Section labels ("Our Story", "The Chef"). Always preceded by a 40px × 1px Aged Gold rule. This is the only eyebrow-style element; it functions as a navigation cue inside the page, not a generic section divider.
- **Quote / Italic** (Cormorant Garamond, italic, 300, `clamp(1.3rem, 2.5vw, 1.8rem)`, line-height 1.6, color Aged Gold Light): Blockquotes and chef citations only.
- **Kanji** (Noto Serif JP, 300, `clamp(60px, 12vw, 130px)` for hero; smaller for decorative accents): Japanese characters. Hero kanji in Aged Gold; decorative ghost kanji (文字) at gold-dim opacity (≤5%), `aria-hidden`.

### Named Rules

**The Weight Lock Rule.** Every typographic role uses weight 300. No bold, no 500, no 700. Emphasis is achieved through size, tracking, and color — not weight. Breaking this rule introduces a different product's visual language into this one.

**The Tracking Axis Rule.** Letter-spacing is the primary expressive variable, not font size. Display type runs wide (0.35em hero, 0.05em heading); micro-labels run widest of all (0.3em). Body type runs at default tracking. Never compress tracking below `normal` (0em) for this typeface at this weight.

## 4. Elevation

This system is **radically flat**. There are no `box-shadow` declarations anywhere in the codebase. Depth is constructed entirely through:

1. **Tonal surface stepping**: void-black → surface-deep → surface-lifted (3 steps, ~10 lightness units apart each). The chef portrait card uses surface-deep against the void-black background; the contrast is subtle enough that the card reads as recessed, not raised.
2. **Overlay gradients**: Linear gradients (rgba(8,6,4,...) composites) simulate aerial depth — cuisine cards darken toward the bottom to lift the text layer, hero overlays compress the sky.
3. **Parallax scroll depth**: Background images travel at a different rate than the viewport. This is the primary depth metaphor for the site — the world behind the surface recedes differently than the surface itself.
4. **Backdrop blur** (nav scrolled state only): `backdrop-filter: blur(12px)` on the navigation after scroll — the only blur in the system, and it appears only after the page has moved, signalling that the nav has become a glass layer over the scrolled content.

### Named Rules

**The No-Shadow Rule.** `box-shadow` is prohibited. If a surface needs to feel elevated, use a tonal background shift, a hairline gold-dim border, or a gradient overlay. Shadows belong to a different material language (plastic, paper); this system is lacquer and stone.

**The Blur Exception Rule.** Backdrop blur is used in exactly one context: the scrolled navigation state. It is a functional signal (the nav is now overlaying content), not a decorative effect. Do not apply blur to cards, modals, or other surfaces.

## 5. Components

### Buttons

Hard-edged, sparse, gold-bordered. Every click feels weighted — like placing chopsticks. No rounded corners anywhere.

- **CTA Button (Reservation):** 1px solid Aged Gold border, Aged Gold text, `1rem 3rem` padding, 10px Inter uppercase, letter-spacing 0.3em. Hover: full Aged Gold fill, Void Black text, `transition: background 0.4s, color 0.4s`. No border-radius. No shadow. Focus-visible: 1px gold outline at 4px offset.
- **Nav Reserve Button:** Lighter ghost variant — 1px solid gold-dim (rgba 25%), Aged Gold text, `0.5rem 1.2rem` padding. Hover: `rgba(201,169,110,0.08)` fill, border upgrades to full Aged Gold. The reserve button is the same CTA compressed for the nav context.

### Navigation

Fixed position, fully transparent at rest — it does not exist as a visual layer until the user scrolls. After 80px scroll: `background rgba(8,6,4,0.92)`, `backdrop-filter blur(12px)`, 1px gold-dim bottom border, reduced vertical padding. Transition: 0.5s ease-out on both background and blur.

Links: 10px Inter, letter-spacing 0.22em, uppercase, Stone Muted color at rest. Hover: Aged Gold color + 1px Aged Gold underline that slides in from left (width 0 → 100%, 0.4s ease-out). The Reserve link is styled as the ghost button.

Mobile: Full-screen overlay at `rgba(8,6,4,0.97)` + `backdrop-filter blur(20px)`. Links are display-type (Cormorant Garamond, clamp(2rem, 6vw, 3rem), letter-spacing 0.15em) — the mobile menu is a brief luxury experience, not a utilitarian list.

### Cards (Cuisine)

340 × 460px (desktop), responsive to 100% width on mobile. Hard edges, zero radius. Full-bleed image beneath a gradient overlay (`linear-gradient(to top, rgba(8,6,4,0.88) 0%, transparent 55%)`).

At rest: image fills the frame. On hover: image scales to 1.06 (0.8s ease-out-quart), card info translates from +12px to 0 (0.5s ease-out-quart), dish description fades in from opacity 0 (0.4s, 0.1s delay). The reveal is the product — each card has its own small ceremony.

### Portrait Card (Chef)

Background surface-deep, 1px gold-dim border on all sides. Image area is fixed height (460px desktop, 340px mobile), `object-position: top center`. Below the image: 1px gold-dim border divider, `1.5rem 2rem` padding, chef name in Cormorant Garamond 1.5rem weight 300, role label in Inter 9px uppercase Aged Gold.

No radius. No shadow. The card reads as a physical object — a framed photograph in a frame.

### Section Label

9px Inter uppercase, Aged Gold, letter-spacing 0.3em. Always rendered as a flex row with a 40px × 1px Aged Gold rule as `::before`. This is a signature pattern; it must appear consistently or not at all. Do not use section labels as pure decorative eyebrows; they must link to real navigational or structural meaning.

### Decorative SVG Lines

Curved SVG paths (`stroke: rgba(201,169,110,0.2)`, `stroke-width: 1`, animated stroke-dashoffset) appear at section boundaries. These are the system's only purely decorative element — thin enough to read as texture rather than illustration. They do not convey information; they contribute spatial rhythm at the periphery. Keep them at the viewport edge, never centered.

## 6. Do's and Don'ts

### Do:

- **Do** keep Aged Gold (`#c9a96e`) as the sole expressive accent. Every gold instance must earn its place by directing the eye toward something specific.
- **Do** use hard edges (0 border-radius) on all interactive and container elements. The material language is stone and lacquer, not soft surfaces.
- **Do** build depth through tonal surface steps and parallax rather than shadows or blur.
- **Do** use `cursor: none` on desktop and replace it with the custom dot + ring cursor — it is part of the tactile ceremony. Degrade gracefully to `cursor: auto` on mobile (`max-width: 900px`).
- **Do** animate with GSAP using `ease: 'power3.out'` or `'power2.out'` for all reveals. Exit animations use `'power2.in'`. Never use bounce, elastic, or spring easing.
- **Do** wrap all `@keyframes` and GSAP entrances in `@media (prefers-reduced-motion: reduce)` alternatives — crossfade or instant state change. The motion is a luxury, not a requirement.
- **Do** use `aria-hidden="true"` on all decorative kanji characters and SVG paths.
- **Do** maintain line length at ≤52ch for body copy columns (the story section sets this correctly; match it elsewhere).
- **Do** keep Inter at weight 300 for all body roles. The typeface at this weight reads as refined restraint; heavier weights introduce a different visual register.

### Don't:

- **Don't** over-produce, hype, or perform rarity — this is the "Trendy Tokyo omakase Instagram bait" anti-pattern PRODUCT.md names directly. No numbered dish reveals choreographed as spectacle. No steam. No chef-as-celebrity framing.
- **Don't** use any second expressive color. There is no secondary brand accent in this system. If a UI element needs emphasis beyond Aged Gold, use size, tracking, and position instead.
- **Don't** add `box-shadow` to any element. The No-Shadow Rule is absolute.
- **Don't** use `border-radius` greater than 0 on any brand-facing element. Even form inputs should be sharp-cornered in this system.
- **Don't** introduce the cream/sand/warm-neutral body background (`--cream` / `#f0ebe0`) as a page background. It exists only as foreground text color. A warm near-white body background is the AI default-2026 move and the opposite of this system's material language.
- **Don't** add gradient text (`background-clip: text`). The gold is used as a solid foreground color. Gradient text is decorative and meaningless in this context.
- **Don't** add side-stripe `border-left` accent borders larger than 1px. The chef quote uses `border-left: 2px solid var(--gold)` — this is the maximum and it is specifically for blockquotes. Do not extend it to cards, alerts, or list items.
- **Don't** add new sections to the page with the section-label eyebrow pattern as pure scaffolding. The label + 40px rule is a navigational system, not a generic divider.
- **Don't** use pure black (`#000000`) or pure white (`#ffffff`). Every surface in this system has trace warmth. Substituting pure values breaks the material coherence.
