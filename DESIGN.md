---
name: Klara Project
description: Christian Clarity for the AI Age
colors:
  primary: "#243C6B"
  gold: "#E8A850"
  gold-dark: "#D08830"
  coral: "#F97316"
  cream: "#FAFAFA"
  cream-dark: "#F5F5F5"
  charcoal: "#1E293B"
  charcoal-muted: "#475569"
  background: "#F9F7F6"
  foreground: "#3B302B"
  border: "#E3E0DD"
  destructive: "#A63F3F"
typography:
  display:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
  title:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.55
  quote:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.33
  body:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "'IBM Plex Sans', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
rounded:
  md: "6px"
  lg: "9px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  section-sm: "56px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.cream}"
    rounded: "{rounded.full}"
    padding: "8px 32px"
    height: "44px"
  button-inverse:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    padding: "8px 32px"
    height: "44px"
  button-form:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    padding: "8px 32px"
    height: "44px"
  amount-option:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  amount-option-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "36px"
  card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.2xl}"
    padding: "24px"
  status-chip:
    textColor: "{colors.charcoal-muted}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  nav-item-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.cream}"
    rounded: "{rounded.full}"
    padding: "8px 16px"
---

# Design System: Klara Project

## Overview

**Creative North Star: "The Clear Window"**

The name Klara comes from the German word for "clear," and the design takes that literally. Pages are light, open, and plain. Nothing stands between the reader and the point: near-white ground, dark ink, one navy for action, and room around the words.

Clear does not mean cold. Serif headings and italic scripture give the site a voice older than software. Photographs show people talking with each other. Gold appears in small amounts, like light through the glass.

The site speaks about AI and human dignity, so it must not look like an AI product launch. It uses no gradient text, glows, pulsing dots, or bouncing arrows. This file replaces the terracotta palette and gradient treatments in `design_guidelines.md`.

**Key Characteristics:**
- Near-white pages with alternating light bands and a few dark navy-charcoal bands
- One action color: navy
- Serif for headings and scripture; sans serif for everything people read or use
- Pill-shaped calls to action; slightly rounded form controls
- Thin borders and faint shadows

## Colors

A cool, quiet palette of navy, ink, and near-white, with gold and orange as small accents.

### Primary
- **Klara Navy** (`primary`): Buttons, links, active navigation, selected options, focus rings, icons, and the closing call-to-action band. At 5% to 10% opacity it tints cards, icon tiles, and chips.

### Secondary
- **Window Gold** (`gold`): The second line of the homepage headline, scripture, statistics, and links on dark bands. On light bands, use it only for rules, borders, and tints.
- **Deep Gold** (`gold-dark`): Small icons beside text, such as in the giving portal. Too light for text on light bands.

### Tertiary
- **Signal Orange** (`coral`): The third accent, after navy and gold: the "Empower" rule and one statistic on the dark band.

### Neutral
- **Pane** (`cream`): The main page ground, card fill, and text on dark bands. The token is named "cream" but is a neutral near-white.
- **Shaded Pane** (`cream-dark`): Alternate section bands, plain page headers, and quiet notice boxes.
- **Ink** (`charcoal`): Headings and body text on light bands; also the ground of dark bands and the footer.
- **Soft Ink** (`charcoal-muted`): Supporting text, captions, and citations.
- **Field** (`background`) and **Field Ink** (`foreground`): Form control fill, and form control text and outline. These are slightly warm.
- **Hairline** (`border`): Dividers and card edges.
- **Error Red** (`destructive`): Errors and destructive actions only.

### Named Rules
**The One Action Rule.** If it is navy and solid, it can be pressed or it is selected. On navy and dark bands, the main action inverts to a near-white fill with navy text.

**The Gold Needs Dark Rule.** Gold text belongs on dark bands, where contrast is about 7:1 on Ink. On light bands it falls to about 2:1 and fails accessibility.

**The Mission Order Rule.** When Equip, Engage, and Empower appear together, they are navy, gold, and orange, in that order.

## Typography

**Display and Body Font:** IBM Plex Sans (with sans-serif)
**Heading and Quote Font:** Source Serif 4 (with Georgia, serif)

The serif carries conviction: titles, section headings, and scripture. The sans serif carries use: body text, labels, buttons, and forms. The homepage headline is the one large sans-serif heading.

### Hierarchy
- **Display** (700, 72px desktop, 60px tablet, 48px mobile, line-height 1.05): The homepage headline only.
- **Page title** (Source Serif 4, 700, 48px desktop, 36px mobile): The single main heading on each inside page.
- **Headline** (Source Serif 4, 30px, weight 600): Section headings on inside pages. Homepage section headings run 36px desktop and 30px mobile, in weight 400 or 600.
- **Title** (600, 16px to 20px): Card headings, in sans serif. Larger panels use Source Serif 4 at 24px.
- **Statistic** (Source Serif 4, 700, 60px to 96px): Figures in the statistics band only.
- **Quote** (Source Serif 4 italic, 400, 24px desktop, 20px mobile): Scripture and quotations, with the source below in sans serif, weight 500.
- **Body** (400, 16px, line-height 1.625): Running text. Introductions use 18px. Limit measure to 768px.
- **Label** (500, 14px): Form labels. Supporting card text is also 14px, at weight 400.
- **Section label** (500, 14px, uppercase, tracking 0.2em): The short line above some homepage headings.

### Named Rules
**The Serif Speaks Rule.** Use the serif for headings and quotations. Never use it for body text, buttons, labels, or form text.

**The Sentence Case Rule.** Write headings in sentence case. Reserve capitals for the logo tagline, section labels, story categories, and footer headings.

## Layout

Content sits in a centered container (1280px maximum) with 16px side gutters on mobile and 32px on desktop. Inside-page sections use 24px and 40px. Reading text narrows to 768px. Forms, calls to action, and quotations stay in a similar narrow column.

Pages are built as full-width bands. Light bands alternate between Pane and Shaded Pane. Homepage bands use 56px vertical padding on mobile and 80px on desktop; inside-page bands use 64px and 96px. The hero fills at least 90% of the viewport height.

Card grids collapse to one column on mobile, with 16px to 32px gaps. Breakpoints are 640px, 768px, 1024px, and 1280px. Most layouts change at 768px, including the switch from menu button to full navigation.

### Named Rules
**The Quiet Dark Rule.** Dark bands mark a change of weight: urgency, partnership, the closing call to action, and the footer. Everything else stays light.

## Elevation & Depth

The site is nearly flat. Depth comes from alternating bands and thin borders. Shadows are faint and support the border rather than replace it. These are Tailwind's standard values; the `--shadow-*` values in `index.css` are not connected to any class.

### Shadow Vocabulary
- **Resting** (`0 1px 2px 0 rgb(0 0 0 / 0.05)`): `shadow-sm`, for cards.
- **Raised** (`0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`): `shadow-md`, for card hover.
- **Floating** (`0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): `shadow-lg`, for the mobile menu and cookie notice.

### Named Rules
**The Border First Rule.** A card is defined by its hairline border. If a card needs a heavy shadow to be seen, change the band behind it.

## Shapes

Corners are soft and follow a clear split. Pills (9999px) mark navigation, calls to action, and status chips. Form controls use 6px. Cards and panels use 12px to 16px. Notice boxes use 9px.

Short rounded bars (48px or 64px wide, 4px tall) in an accent color sit above mission cards and headings. Icons are thin-line (Lucide) in navy, on a circle or rounded square tinted with 10% navy.

### Named Rules
**The Pill and Form Rule.** Buttons that lead somewhere are pills. Buttons and options inside a form have 6px corners. The footer newsletter signup is the one pill-shaped form.

## Components

### Buttons
Plain and confident: solid color, short label, no decoration.
- **Primary:** Navy fill, near-white text, weight 600, pill shape, at least 42px tall (44px for large). Often ends with a small right arrow that moves 4px on hover.
- **Inverse:** Near-white fill with navy text. The main action on navy and dark bands.
- **Outline:** A thin navy border, navy text, and no fill on light bands. On photographs and dark bands, 10% near-white fill with near-white text.
- **Form:** Navy fill with 6px corners. Full width when it completes a donation.
- **Hover and active:** A dark overlay of 3% on hover and 8% on press.
- **Focus:** A 1px navy ring.
- **Disabled:** 50% opacity. While working, the label changes and a spinner appears.

### Chips
Small and quiet, for status only.
- **Style:** Pill, 12px text at weight 600, on a 5% to 10% tint. Used for "In Development" and "Coming Soon."

### Cards
Light panels with a hairline edge.
- **Shape:** 16px corners on the homepage and 12px on inside pages.
- **Fill:** Pane on light bands. Story cards alternate 5% navy and 5% gold tints.
- **Padding:** 20px to 32px.
- **Hover:** Slightly deeper shadow over 300ms; the border may take a navy tint.

### Inputs and Options
Clear edges and labels that stay visible.
- **Style:** Label above the field, 6px corners, dark 1px outline, warm near-white fill, 36px tall. The newsletter email field is 44px.
- **Focus:** A 2px navy ring with a 2px offset.
- **On dark bands:** 10% near-white fill, 20% to 30% near-white border, near-white text.
- **Donation options:** A row of 2px-bordered choices. The selected choice turns solid navy.
- **Errors:** Plain-language message near the field or in a notice, never color alone.

### Navigation
Always present and never loud.
- **Desktop:** A sticky 80px bar (64px on mobile) at 90% Pane with a light blur and hairline base. Items are 15px pills; the current page is solid navy. Donate is always solid navy, with "Manage your giving" beneath it.
- **Mobile:** A menu button opens a full-width panel with 18px items over a 50% Ink scrim.
- **Skip link:** "Skip to content" appears on keyboard focus.

### Page Header
Orients the reader in one glance. A large serif title and one line of supporting text, left-aligned, either on Shaded Pane or over a darkened photograph. AI-generated images carry a visible notice.

### Scripture Block
The signature component. Centered serif italic, at most 768px wide, with the reference beneath in sans serif. Ink on light bands; gold or near-white on dark bands.

### Logo
A text wordmark: "Klara Project" in Source Serif 4 at regular weight, over "Christian Clarity for the AI Age" in spaced 10px capitals. It has no icon badge.

## Do's and Don'ts

### Do:
- **Do** use navy (#243C6B) for every main action on light bands, and near-white (#FAFAFA) for main actions on dark bands.
- **Do** use pills for navigation and calls to action, and 6px corners inside forms.
- **Do** set scripture in Source Serif 4 italic with its reference.
- **Do** alternate #FAFAFA and #F5F5F5 bands to separate sections.
- **Do** use the color tokens in `tailwind.config.ts` and `client/src/index.css` instead of new hex values.
- **Do** keep text contrast at 4.5:1 or higher (3:1 for large text) and honor reduced-motion settings.
- **Do** show real people in conversation, and label any AI-generated image legibly.

### Don't:
- **Don't** use gradient text, glows, pulsing dots, or bouncing arrows.
- **Don't** set gold (#E8A850), deep gold (#D08830), or orange (#F97316) as text on light bands.
- **Don't** place a solid navy button on an Ink band without another cue; the two colors contrast at only 1.35:1.
- **Don't** use terracotta (#B85C38) or the unused teal colors in `tailwind.config.ts`.
- **Don't** add a thick colored stripe to one side of a card; use the short accent bar instead.
- **Don't** add a dark theme on the strength of the `.dark` values in `index.css`; no page uses them.
