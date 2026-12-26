---
name: Klara Project
description: Christian Clarity for the AI Age
colors:
  primary: "#243C6B"
  gold: "#E8A850"
  gold-dark: "#8A5A14"
  coral: "#F97316"
  cream: "#F9F6F1"
  cream-dark: "#F1ECE4"
  charcoal: "#1E293B"
  charcoal-muted: "#475569"
  background: "#F9F7F6"
  foreground: "#3B302B"
  border: "#E3E0DD"
  destructive: "#A63F3F"
typography:
  display:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.022em"
  section-title:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "3.25rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.018em"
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
    fontSize: "2.125rem"
    fontWeight: 400
    lineHeight: 1.35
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
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  section-sm: "64px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.cream}"
    rounded: "{rounded.full}"
    padding: "8px 32px"
    height: "44px"
  button-accent:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.full}"
    padding: "8px 32px"
    height: "48px"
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
    backgroundColor: "#FDFDFC"
    textColor: "{colors.charcoal}"
    rounded: "{rounded.xl}"
    padding: "32px"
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

The name Klara comes from the German word for "clear," and the design takes that literally. Pages are light, open, and plain. Nothing stands between the reader and the point: a warm cream ground, dark ink, navy for structure, gold for the invitation to give, and room around the words.

Clear does not mean cold. Serif headings and italic scripture give the site a voice older than software. Photographs show people talking with each other, and on the homepage the photograph stands clear, with no overlay or text on top of it.

The site speaks about AI and human dignity, so it must not look like an AI product launch. It uses no gradient text, glows, pulsing dots, or bouncing arrows. This file replaces the terracotta palette and gradient treatments in `design_guidelines.md`.

**Key Characteristics:**
- Warm cream pages with a few full-width navy, charcoal, and gold bands
- Navy for action on light bands; gold for action on navy
- Serif for headings, scripture, and statistics; sans serif for reading and use
- Pill-shaped calls to action; slightly rounded form controls
- Ruled lists and hairlines before cards and shadows

## Colors

Navy and gold on warm cream, with dark ink for text.

### Primary
- **Klara Navy** (`primary`): Buttons, links, active navigation, selected options, focus rings, icons, and small serif headings in lists. Also the ground of the homepage hero, partnership band, and closing bands. At 5% to 10% opacity it tints panels and icon tiles.

### Secondary
- **Window Gold** (`gold`): The main action on navy bands, the church invitation band, the rules above Equip, Engage, and Empower, and scripture and links on dark bands. On light bands, use it only for rules, borders, and tints.
- **Deep Gold** (`gold-dark`): The only gold dark enough for text on light bands (5.5:1).

### Tertiary
- **Signal Orange** (`coral`): One accent bar on the Next Generation page. Do not add new uses.

### Neutral
- **Pane** (`cream`): The main page ground, and text on dark bands. A warm cream.
- **Shaded Pane** (`cream-dark`): Alternate section bands, plain page headers, and quiet notice boxes. A deeper cream.
- **Ink** (`charcoal`): Headings and body text on light bands; also the ground of dark bands and the footer.
- **Soft Ink** (`charcoal-muted`): Supporting text, captions, and citations.
- **Field** (`background`) and **Field Ink** (`foreground`): Form control fill, and form control text and outline. These are slightly warm.
- **Hairline** (`border`): Dividers and card edges.
- **Error Red** (`destructive`): Errors and destructive actions only.

### Named Rules
**The One Action Rule.** On light and gold bands, the main action is solid navy. On navy bands, it is gold with Ink text on the homepage, or cream with navy text on inside pages. Each group of buttons has one solid button; the rest are outlined.

**The Gold Needs Dark Rule.** Gold text belongs on dark bands, where contrast is about 7:1 on Ink and 5:1 on navy. On cream it falls to about 2:1 and fails accessibility. Use deep gold there.

**The Mission Order Rule.** Equip, Engage, and Empower always appear together in that order, at equal weight.

## Typography

**Display and Body Font:** IBM Plex Sans (with sans-serif)
**Heading and Quote Font:** Source Serif 4 (with Georgia, serif)

The serif carries conviction: titles, section headings, statistics, and scripture. The sans serif carries use: body text, labels, buttons, and forms.

### Hierarchy
- **Display** (Source Serif 4, 600, 60px desktop, 44px mobile, line-height 1.04): The homepage headline only.
- **Section title** (Source Serif 4, 600, fluid from 34px to 52px, line-height 1.1): Every homepage section heading, through the `.section-title` class.
- **Page title** (Source Serif 4, 700, 48px desktop, 36px mobile): The single main heading on each inside page.
- **Headline** (Source Serif 4, 30px, weight 600): Section headings on inside pages.
- **Title** (600, 16px to 18px): Card headings, in sans serif. List headings and larger panels use Source Serif 4 at 20px to 30px.
- **Statistic** (Source Serif 4, 600, 48px to 60px): Figures in the statistics band, in cream. The three mission verbs use weight 400, 48px to 72px.
- **Quote** (Source Serif 4 italic, 400, fluid from 24px to 34px): Scripture and quotations, through the `.scripture` class, with the source below in sans serif. Older inside-page quotations run 20px to 24px.
- **Body** (400, 16px, line-height 1.625): Running text on inside pages. Homepage text and introductions use 18px to 20px. Limit measure to about 60 characters.
- **Label** (500, 14px): Form labels. Supporting card text is also 14px, at weight 400.
- **Capitals** (500 to 600, 12px to 14px): The logo tagline and footer headings only.

### Named Rules
**The Serif Speaks Rule.** Use the serif for headings, quotations, statistics, and the founder's story. Never use it for running text, buttons, labels, or form text.

**The Sentence Case Rule.** Write headings and button labels in sentence case. Some inside-page buttons still use title case; change them when you edit them.

## Layout

Content sits in a centered container (1280px maximum) with 16px side gutters on mobile and 32px on desktop. Inside-page sections use 24px and 40px. Homepage sections use a 12-column grid with the heading at left and detail beside it, left-aligned. Inside-page reading text narrows to 768px.

Pages are built as full-width bands. Light bands alternate between Pane and Shaded Pane. Homepage bands use 64px vertical padding on mobile and 112px on desktop; inside-page bands run 48px to 96px. The hero sets text on navy beside the photograph on desktop and below it on phones.

Card grids collapse to one column on mobile, with 16px to 32px gaps. Breakpoints are 640px, 768px, 1024px, and 1280px. Inside-page grids change at 768px. The full navigation and two-part homepage layouts begin at 1024px. Pages must fit a 320px screen.

### Named Rules
**The Colored Band Rule.** Colored bands mark a change of weight. Charcoal states the urgency and closes the page. Navy opens the homepage and asks for partnership. Gold invites churches, once. Everything else stays cream.

## Elevation & Depth

The site is nearly flat. Depth comes from alternating bands and thin rules. Homepage sections have no shadows. Shadows are faint and support the border rather than replace it. These are Tailwind's standard values; the `--shadow-*` values in `index.css` are not connected to any class.

### Shadow Vocabulary
- **Resting** (`0 1px 2px 0 rgb(0 0 0 / 0.05)`): `shadow-sm`, for inside-page cards.
- **Floating** (`0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): `shadow-lg`, for the mobile menu.
- **Notice** (`0 -6px 24px rgba(30,41,59,0.10)`): The cookie notice at the foot of the screen.

### Named Rules
**The Border First Rule.** A card is defined by its hairline border. If a card needs a heavy shadow to be seen, change the band behind it.

## Shapes

Corners are soft and follow a clear split. Pills (9999px) mark navigation, calls to action, and status chips. Form controls use 6px. Cards use 12px. Notice boxes, dialogs, and the founder photograph use 9px.

Full-width hairlines divide lists, and 2px gold or navy rules open a column. On inside pages, short rounded bars (48px or 64px wide, 4px tall) sit above some headings. Icons are thin-line (Lucide) in navy, on a circle or rounded square tinted with 10% navy.

### Named Rules
**The Pill and Form Rule.** Buttons that lead somewhere are pills. Buttons and options inside a form have 6px corners. Two forms use pill buttons: the footer newsletter signup and the white paper dialog. So does the church inquiry on its navy band.

## Components

### Buttons
Plain and confident: solid color, short label, no decoration.
- **Primary:** Navy fill, cream text, weight 600, pill shape, at least 42px tall (48px for main homepage actions). May end with a small right arrow that moves 4px on hover.
- **Accent:** Gold fill with Ink text, 48px tall. The main action on the homepage's navy bands.
- **Inverse:** Cream fill with navy text. The main action on inside-page navy bands.
- **Outline:** No fill. A navy border and text on light bands; a 60% to 100% cream border and cream text on navy bands.
- **Form:** Navy fill with 6px corners. Full width when it completes a donation.
- **Hover and active:** A dark overlay of 3% on hover and 8% on press.
- **Focus:** A 2px ring, offset from the button.
- **Disabled:** 50% opacity. While working, the label changes and a spinner appears.

### Chips
Small and quiet, for status only.
- **Style:** Pill, 12px text at weight 600, on a 5% to 10% tint. Used on the Next Generation page. The homepage groups programs under plain headings instead.

### Cards
Light panels with a hairline edge, for forms, giving, and inside pages. The homepage uses ruled lists.
- **Shape:** 12px corners.
- **Fill:** Nearly white (#FDFDFC), or a 5% navy tint for a featured panel.
- **Padding:** 24px to 32px.
- **Hover:** None; cards are not clickable.

### Ruled Lists
The homepage's main pattern for stories, statistics, and programs. Each row sits between hairlines (20% Ink on cream, 25% cream on charcoal), with a serif heading or figure at left and 18px text at right. Rows stack on phones.

### Inputs and Options
Clear edges and labels that stay visible.
- **Style:** Label above the field, 6px corners, dark 1px outline, warm near-white fill, 36px tall. The newsletter field is 44px and the white paper field is 48px.
- **Focus:** A 2px navy ring with a 2px offset.
- **On dark bands:** 10% cream fill, 20% to 30% cream border, cream text.
- **Donation options:** A row of 2px-bordered choices. The selected choice turns solid navy.
- **Errors:** Plain-language message near the field or in a notice, never color alone.

### Navigation
Always present and never loud.
- **Desktop:** A sticky 72px bar with a hairline base. Items are 16px pills; the current page is solid navy. "Manage your giving" is a quiet link, and Donate is always solid navy.
- **Mobile:** A menu button opens a full-width panel of serif 20px links, 56px tall and divided by hairlines, over a 50% Ink scrim. Donate sits below them.
- **Skip link:** "Skip to content" appears on keyboard focus.

### Page Header
Orients the reader in one glance. A large serif title and one line of supporting text, left-aligned, either on Shaded Pane or over a darkened photograph. AI-generated images carry a cream notice on a dark label.

### Scripture Block
The signature component. Large serif italic with the reference and translation beneath in sans serif, as in "Colossians 2:8 (ESV)." Centered on light bands; left-aligned beside text on dark bands. Ink on light bands; gold or cream on dark bands.

### Logo
A text wordmark: "Klara Project" in Source Serif 4 at regular weight, over "Christian Clarity for the AI Age" in spaced 12px capitals. It has no icon badge.

## Do's and Don'ts

### Do:
- **Do** use navy (#243C6B) for the main action on light bands, and gold (#E8A850) with Ink text on the homepage's navy bands.
- **Do** use pills for navigation and calls to action, and 6px corners inside forms.
- **Do** set scripture in Source Serif 4 italic with its reference.
- **Do** alternate #F9F6F1 and #F1ECE4 bands to separate sections.
- **Do** cite a source, with a link, for every statistic and quotation.
- **Do** use the color tokens in `tailwind.config.ts` and `client/src/index.css` instead of new hex values.
- **Do** keep text contrast at 4.5:1 or higher (3:1 for large text) and honor reduced-motion settings.
- **Do** show real people in conversation, and label any AI-generated image legibly.

### Don't:
- **Don't** use gradient text, glows, pulsing dots, or bouncing arrows.
- **Don't** set gold (#E8A850) or orange (#F97316) as text on light bands. Use deep gold (#8A5A14).
- **Don't** place a solid navy button on an Ink band without another cue; the two colors contrast at only 1.35:1.
- **Don't** use terracotta (#B85C38) or teal.
- **Don't** add a thick colored stripe to one side of a card, or small capital labels above headings.
- **Don't** place text over the homepage photograph.
- **Don't** add a dark theme on the strength of the `.dark` values in `index.css`; no page uses them.
