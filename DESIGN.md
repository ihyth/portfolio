---
name: Ihyth Ananthapalli
description: A one-page portfolio drawn as a threat-model drawing set, where the red trust boundary marks where AI stops and a person decides.
colors:
  film: "#EEF1F2"
  film-deep: "#E1E6E9"
  ink: "#14202B"
  ink-2: "#364451"
  rule: "#55626D"
  red: "#C2342A"
  faint: "rgb(20 32 43 / 0.13)"
  wire: "rgb(20 32 43 / 0.2)"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, min(1rem + 5.4vw, 0.75rem + 8.6svh), 6rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Barlow Semi Condensed, Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.35rem + 3.2vw, 4rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Barlow Semi Condensed, Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.005em"
  lettering:
    fontFamily: "Barlow Semi Condensed, Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "\"tnum\" 1"
  lede:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 0.98rem + 0.35vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Barlow Semi Condensed, Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.12em"
  hand:
    fontFamily: "Kalam, Barlow, cursive"
    fontSize: "clamp(1.125rem, 0.9rem + 0.8vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1
rounded:
  none: "0px"
  hair: "2px"
  stamp: "3px"
  node: "50%"
spacing:
  grid: "24px"
  frame: "14px"
  band: "11px"
  pad: "clamp(20px, 4vw, 64px)"
  rail: "104px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.film}"
    typography: "{typography.lettering}"
    rounded: "{rounded.hair}"
    padding: "0.7em 1.15em"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.red}"
    textColor: "#FFFFFF"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.lettering}"
    rounded: "{rounded.hair}"
    padding: "0.7em 1.15em"
    height: "46px"
  button-outline-hover:
    backgroundColor: "{colors.film-deep}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.lettering}"
    padding: "0.7em 1.15em"
  title-block:
    backgroundColor: "{colors.film}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "9px 14px 11px"
  process-bubble:
    backgroundColor: "{colors.film}"
    textColor: "{colors.ink}"
    rounded: "{rounded.node}"
    size: "116px"
  sheet-node:
    backgroundColor: "{colors.film}"
    textColor: "{colors.ink}"
    rounded: "{rounded.node}"
    size: "64px"
  sheet-node-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.film}"
  entity-box:
    backgroundColor: "{colors.film}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
  decision-stamp:
    backgroundColor: "transparent"
    textColor: "{colors.red}"
    rounded: "{rounded.stamp}"
    padding: "6px 14px 4px"
---

# Design System: Ihyth Ananthapalli

## Overview

**Creative North Star: "The Threat-Model Drawing Set"**

The whole site is one engineering drawing. Blue-black ink lines sit on cool drafting film with a faint 24px dot grid, inside a double-ruled sheet border lettered A to F across the top and 1 to 4 down the side. Every section is a sheet in the set and a node on one data flow; a spine line runs from the hero's trust boundary down through the sheet numbers 2.0 to 6.0 and is drawn by scroll. The component language is data flow diagram notation, not UI kit: outside parties are rectangles, processes are numbered circles, data stores are open boxes between two parallel rules, flows are arrows, and trust boundaries are red, dashed and slightly wobbly, drawn by hand around the content they guard.

Red is the reviewer. It is the trust boundary, the hand-lettered Kalam note in the margin, the findings flags, the decision stamp, and the places where the visitor acts (the focus ring, the hover on the primary action). Everything else is ink at three weights of emphasis on film. There is no depth: no cards, no elevation, no gradient fills, no glyph icons. Hierarchy comes from lettering size, line weight (1.5px ink, 0.75px hairlines, 2 to 2.25px red), and the drawing's own structure.

Motion is the act of drawing. Lines draw along their own paths, labels arrive after their shape, arrowheads wait for their wire, a packet travels a flow and halts at the boundary. Every drawing rests as plain solid lines; motion only ever reveals what the page already shows without it.

It rejects the dark developer portfolio (gradient hero, skill bars, project cards) and the hacker terminal.

**Key Characteristics:**
- Ink line drawing on drafting film, 24px dot grid, fixed double-ruled sheet frame with zone letters and numbers.
- DFD notation as the component vocabulary; title blocks, a parts list and a revisions table as the data surfaces.
- One red with one meaning: the human side of the line.
- Condensed engineering lettering for everything structural, a plain sans for reading, a hand for the reviewer.
- Flat, square-cornered, hairline-ruled; circles only where the notation calls for a process or a sheet node.
- One ease, cubic-bezier(0.16, 1, 0.3, 1), for drawing, fading and state change; only the hand note writes at an even pen pace.

## Colors

A drafting palette: two films, three inks and one red pen.

### Primary
- **Reviewer's Red** (#C2342A): trust boundaries (2.25px, dash 12 8, round caps), boundary labels, the Kalam margin notes, finding flags and numbered balloons when active, the decision stamp, the packet on the hero flow and the spine, the 3px focus ring, link and nav hover underlines, and the primary button's hover fill. 4.84:1 on film; white on red is 5.50:1.

### Neutral
- **Drafting Film** (#EEF1F2): the page, and the fill of every drawn shape so lines and the spine pass behind nodes cleanly.
- **Film Shadow** (#E1E6E9): the only second surface. Table header rows, the outline button's hover, the active balloon note. Never a card.
- **Drawing Ink** (#14202B): headings, body text, every 1.5px line, the primary button, the active sheet node. 14.55:1 on film.
- **Second Ink** (#364451): ledes, descriptions, flow labels, quieter prose. 8.80:1 on film.
- **Rule Grey** (#55626D): uppercase field labels, zone letters, table headers, colophon, inactive step tabs. 5.52:1 on film, 4.98:1 on film-deep.
- **Dot Grid** (rgb(20 32 43 / 0.13)): the 1px dots of the 24px grid, nothing else.
- **Pencil Wire** (rgb(20 32 43 / 0.2)): the undrawn spine route and the hairline separators inside VRIA lists.

### Named Rules
**The One Red Rule.** Red is the human side of the line: a trust boundary, a reviewer's mark, a decision, or the point where the visitor acts. If a red element is none of those, it is wrong.

**The Film Fill Rule.** Every drawn shape and every ruled block is filled with film, so the dot grid and the spine disappear behind it and the drawing reads as ink on one sheet.

## Typography

**Display and Lettering Font:** Barlow Semi Condensed 600/700 (fallback Barlow, ui-sans-serif, system-ui). The engineer's lettering: headings, node names, title-block values, buttons, labels.
**Body Font:** Barlow 400/500 (fallback ui-sans-serif, system-ui), tabular numerals throughout.
**Hand:** Kalam 400 (fallback Barlow, cursive), red only, for the reviewer's voice.

All three are self-hosted woff2, latin and latin-ext subsets, `font-display: swap`.

### Hierarchy
- **Display** (700, clamp(2.75rem, min(1rem + 5.4vw, 0.75rem + 8.6svh), 6rem), 0.98, -0.022em): the hero's two-line belief only, each line balanced on its own.
- **Headline** (700, clamp(2.25rem, 1.35rem + 3.2vw, 4rem), 1, -0.015em): one per sheet, h2.
- **Title** (700, clamp(1.5rem, 1.2rem + 1vw, 2rem), 1.1): h3 inside a sheet; block headings drop to 1.5rem.
- **Lettering** (600, 1.0625 to 1.375rem, 1 to 1.3): node names, title-block values (1.25rem), buttons (1.0625rem), table row heads, quoted manager notes' credits.
- **Body** (400, 1.125rem, 1.55; 1.0625rem under 720px): reading text; descriptions inside diagrams at 1rem/1.5 in second ink; measures held at 46 to 75ch.
- **Label** (600, 0.6875 to 0.8125rem, 0.1 to 0.12em tracking, uppercase, rule grey): title-block field names, table header cells, VRIA column heads, the "Key" title. Labels name a field; they never sit above a heading as a kicker.
- **Hand** (Kalam 400, about 1 to 1.6rem, red): margin notes, rotated -3deg, with a hand-drawn arrow.

**The Credentials By Size Rule.** Qualifications are ranked by type size alone (q1 clamp(1.9rem…2.9rem) down to q4 1.25rem), never by badges, bars or icons.

## Layout

The page is a stack of six sheets inside a fixed frame. The frame sits 14px (`--frame`) from the window with an 11px band (`--band`) between its two rules; zone letters A to F and numbers 1 to 4 live in that band. Content is inset by `--edge` (frame plus band) plus `--pad` (clamp(20px, 4vw, 64px)).

Sheet 1 is a full-viewport hero (100svh): wordmark and sheet index on top; below, a two-column grid of the hero flow (`--flow-w` up to 250px, scaled by viewport height) beside the trust boundary that holds the headline and lede, and the title block bottom-right (up to 580px).

Sheets 2 to 6 use a two-column grid: a rail (`--rail`, 104px) carrying the sheet node on the spine, then the sheet body (max 1120px). Sheets open with clamp(96px, 11vw, 168px) of top space. Sections inside a sheet step at 48 to 80px; diagram rows at 44 to 52px.

Breakpoints:
- **901px and wider, max-height 820px:** a short-laptop tightening of hero padding and title-block cells.
- **1180px:** narrower hero flow (200px); the VRIA grid drops from three columns to two, findings span the full width.
- **900px:** the hero flow switches to its wide (horizontal) drawing above the boundary; the practice DFD becomes one chain with descriptions under each bubble; agent and record grids go to one column; the rail narrows to 64px; the sheet strip becomes a bottom bar.
- **720px:** frame 6px, band 7px, pad 18px, rail 44px; zone letters hide; VRIA and other wide SVGs swap to portrait (`svg-tall`) variants; the parts list becomes stacked rows; the strip spans the width and on sheet 1 shows only its action.

## Elevation & Depth

None. The system is flat ink on one sheet; nothing floats above anything else. Separation comes from rules (1.5px ink outlines, 0.75px hairlines), the film fill hiding the grid, and the one tonal step to film-deep.

**Shadow Vocabulary:**
- `0 0 0 var(--frame) var(--film), inset 0 0 0 1px var(--ink)` on `.frame` only: a zero-blur film matte that clears the window margin and draws the frame's inner rule. It is structure, not depth.

**The Flat Sheet Rule.** No blurred or offset shadows, no cards, no gradient fills. A block that needs separating gets a rule or a title-block border.

## Shapes

Square corners everywhere, with three exceptions the notation earns: circles (50%) for processes, sheet nodes, balloons and finding flags; a 2px corner on buttons and the "Checked" mark; a 3px corner on the decision stamp. Lines: 1.5px ink for shapes and wires, 0.75px for table and list hairlines, 2 to 3px red for boundaries and stamps. Trust boundaries are generated paths with a seeded wobble (amplitude up to 7px) and rounded corners, drawn behind content; without JavaScript they fall back to a 2px red dashed outline. Arrowheads are one SVG marker (`#arr`).

## Components

### Buttons
Drafting-room buttons: lettered, outlined, square.
- **Primary (`.btn.btn-ink`):** ink fill, film text, 1.5px ink border, 2px corner, min-height 46px, padding 0.7em 1.15em, Barlow Semi Condensed 600 1.0625rem. Hover: red fill, red border, white text. "Email me" is always this button.
- **Outline (`.btn`):** transparent, ink text and border. Hover: film-deep fill.
- **Quiet (`.btn-quiet`):** no border, 1.5px underline at 0.25em offset; hover turns the underline red. LinkedIn, Copy, "Run it again".
- **States:** active nudges down 1px; disabled at 0.45 opacity with not-allowed cursor; focus-visible is the global 3px red outline at 3px offset. Transitions 160ms on the system ease.

### Title Block
The sheet's identity and the contact surface. A 1.5px ink-bordered grid (1.5fr 1fr; 1fr 1fr on the contact sheet), 0.75px internal rules, cells padded 9px 14px 11px, each a rule-grey uppercase label over a 1.25rem lettered value. The actions row holds Email me, Resume (PDF), LinkedIn.

### Ask AI About Me
Closes the page inside the footer, above the notation line. An h2 at h3 size, the question shown in full, then four outline buttons (ChatGPT, Claude, Perplexity, Gemini) in a wrapping row. Names only, no provider logos or colours. Links work without JavaScript; Gemini's also copies the question, because Gemini takes none from a link. Every new page's footer carries this block.

### Trust Boundary (signature)
A red, dashed (12 8), wobbly rounded line drawn around its content by script, with an uppercase red label sitting on the bottom rule on a film patch. It draws on via a masked dash over 1100ms; when the hero packet arrives the stroke thickens to 3.25px for 420ms.

### DFD Nodes
- **Entity box:** 1.5px ink rectangle, film fill, 16px 24px, 1.375rem lettering.
- **Process bubble:** circle (116px; 96px at 900px; 84px at 720px), number over name. The decision process is outlined in 2px red.
- **Data store:** a 48px band between top and bottom 1.5px rules, the D-number cell divided by a vertical rule, open at both ends.
- **Wires:** script-routed orthogonal 1.5px ink paths with a marker arrowhead and a 14px second-ink label haloed in film; hovering a node thickens the flows that touch it to 2.75px.
- **Key:** a 0.75px-ruled legend of the four symbols.

### Sheet Node and Spine
A 64px circle on the rail (48px, then 36px) carrying the sheet number "2.0" to "6.0". It fills with ink once the scroll-drawn spine passes it. The spine's undrawn route is pencil wire; the drawn part is ink with a 12px red packet at its head.

### VRIA Walk-through (signature)
A bordered sheet with a step bar (Read, Draw, Flag, Decide as joined tabs; the current tab inverts to ink), three columns (documents with drawn page marks and red ticks; the drawn diagram; red-numbered findings), and a decision box inside a trust boundary with the Kalam prompt "waiting for a reviewer: you". The run stops there. The visitor's choice lands a red stamp (3px border, uppercase, rotated -3.5deg).

### Checker's Note
Manager quotes as blockquotes: Barlow 500 1.25rem, credited by an uppercase rule-grey footer led by a small red "Checked" mark rotated -3deg.

### Tables: Parts List and Revisions
Full 0.75px ink grid, film-deep header row with uppercase rule-grey labels, lettered first columns. Under 720px the parts list becomes stacked ruled rows.

### Sheet Strip
The current sheet and the primary action, fixed. At 901px and wider: a small bordered block in the rail's bottom-left corner, "Sheet n of 6" over the title, Email me below. At 900px and narrower: a bottom-right bar. At 720px: full width, and on sheet 1 only the action. Appears with a 420ms rise once the hero leaves; the number rolls in 380ms on change.

### Motion Choreography
The drawing is the animation; every component above follows this timing.

The system ease is cubic-bezier(0.16, 1, 0.3, 1) (`--ease`). The one exception is the Kalam note's write-on, which uses an even pace (cubic-bezier(0.45, 0, 0.55, 1)) because a pen writes at constant speed.

- **Hero entrance:** CSS keyframes with `fill-mode: backwards` only, so every line rests as a plain solid stroke. Shapes draw in 900ms staggered by 130ms; each label fades 380ms after its own shape; arrowheads are held back (keyframe `draw-in-arrow`) until their line arrives; the headline rises in 900ms at 200ms; the margin note writes on at 1500ms; the boundary draws at 750ms.
- **Hero packet:** travels 2300ms, holds at the boundary 2600ms, fades 350ms, waits 700ms; pauses offscreen and when the tab is hidden.
- **Sheet drawings:** fire once, only when the visitor has settled with the sheet in view. A keyboard jump (keys 1 to 6) or an in-page link is one flight that ends at `scrollend`; nothing passed in flight counts as seen. Script-drawn wires use a watcher that restores each arrowhead only when its own line has finished drawing, in either direction. On the practice sheet each wire draws in 700ms, staggered by 260ms, and its label fades in (260ms) 380ms after that wire starts, the same label rule as the hero.
- **VRIA:** Read, Draw, Flag, then it stops at "A person decides". On a choice the decision box grows over 380ms, the stamp lands first (420ms), the conditions follow at +250ms and "Run it again" at +480ms.
- **Spine:** at 901px and wider it starts at the hero boundary's exit, labelled "decision"; it tracks scroll in both normal and reduced motion.
- **Reduced motion:** final drawings at once, a still packet at the boundary, fade-only feedback (the stamp fades in 200ms).

## Do's and Don'ts

### Do:
- **Do** draw new content in DFD notation: rectangles for outside parties, numbered circles for processes, open parallel rules for stores, arrows for flows, red dashed lines for trust boundaries.
- **Do** fill every drawn shape and ruled block with film (#EEF1F2) so the dot grid and spine pass behind it.
- **Do** keep red (#C2342A) for the human side of the line: boundaries, the reviewer's hand, flags, the decision, focus and the primary action's hover.
- **Do** letter structure in Barlow Semi Condensed and read in Barlow; label fields in 0.6875 to 0.8125rem uppercase rule grey at 0.1 to 0.12em.
- **Do** separate with rules: 1.5px ink for shapes, 0.75px hairlines inside tables and lists.
- **Do** animate with cubic-bezier(0.16, 1, 0.3, 1), let lines draw along their paths, hold labels until their shape and arrowheads until their wire, and leave every drawing resting as solid lines.
- **Do** make every motion optional: the page reads complete with no script and under reduced motion.

### Don't:
- **Don't** add cards, blurred or offset shadows, gradient fills or a dark theme.
- **Don't** use red as decoration, for emphasis in prose, or for anything that is not a boundary, a reviewer's mark, a decision or a point of action.
- **Don't** set small red text on film-deep (#E1E6E9); it measures 4.37:1.
- **Don't** add glyph or icon-font icons; any symbol is drawn in the same 1.5px line notation.
- **Don't** put uppercase labels or kickers above headings; labels name title-block fields, table columns and diagram parts only.
- **Don't** round corners beyond 2px (3px on the stamp), except circles the notation calls for.
- **Don't** rank credentials with bars, badges or stars; rank them by type size.
