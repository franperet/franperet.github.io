---
name: Francisco Peret — Portfolio
description: An original early-2000s desktop whose one window is already open on a game developer's night-sea site (itch.io materials, wave lines, line-drawn mate, diamonds) that boots, tilts into the sea and deals the player card.
colors:
  night-river: "#0d1828"
  night-river-alt: "#0f1c2f"
  night-river-deep: "#09121f"
  panel: "#13203a"
  panel-raised: "#182333"
  hairline: "#263b5b"
  hairline-hover: "#3a5682"
  mist-text: "#c5d3e6"
  moon-text: "#edf3fb"
  muted-text: "#97a4b6"
  faint-text: "#7d8a9c"
  sky-link: "#7fb4f2"
  sky-link-strong: "#a9cdf7"
  sky-line: "rgb(127 180 242 / 0.5)"
  ember-gold: "#f2b84b"
  online-green: "#5bd69a"
  desk-select: "#316ac5"
  desk-frame: "#0b4fd6"
  desk-frame-dark: "#0a2f9e"
  desk-title-blue: "#0153e4"
  desk-inactive: "#7e9de4"
  desk-taskbar: "#245edb"
  desk-tray: "#128fe6"
  desk-start-green: "#389838"
  desk-close-red: "#d6491f"
  desk-face: "#ece9d8"
  desk-face-line: "#aca899"
  desk-button-ink: "#003c74"
  desk-button-hover: "#f5b546"
  desk-start-places: "#d3e5fa"
  desk-start-places-line: "#95bdee"
  desk-start-places-ink: "#0a246a"
  desk-band-orange: "#f4a35f"
  desk-balloon: "#ffffe1"
  desk-link: "#0b46c2"
  desk-status-green: "#3cc45c"
  desk-sky: "#3b80e0"
  desk-hill: "#5fb12e"
  desk-shutdown: "#00248c"
  desk-welcome: "#5a7edc"
  desk-ink: "#000000"
  desk-paper: "#ffffff"
  desk-subtext: "#5f5f5f"
typography:
  display:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "clamp(3.2rem, 7vw, 6rem)"
    fontWeight: 200
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 5vw, 4rem)"
    fontWeight: 200
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  subhead:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.6vw, 1.75rem)"
    fontWeight: 300
    lineHeight: 1.15
  role:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.8vw, 1.35rem)"
    fontWeight: 400
    letterSpacing: "0.01em"
  title:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.25
  lead:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 300
    lineHeight: 1.65
  body:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  meta:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "0.86rem"
    fontWeight: 400
    letterSpacing: "0.02em"
  label:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.12em"
  mono:
    fontFamily: "ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "0.8rem"
    letterSpacing: "0.1em"
  desk-ui:
    fontFamily: "Tahoma, Segoe UI, Verdana, Geneva, DejaVu Sans Condensed, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
  desk-small:
    fontFamily: "Tahoma, Segoe UI, Verdana, Geneva, DejaVu Sans Condensed, sans-serif"
    fontSize: "11px"
    fontWeight: 400
  desk-window-title:
    fontFamily: "Trebuchet MS, Tahoma, Segoe UI, DejaVu Sans Condensed, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.2px"
  desk-start:
    fontFamily: "Trebuchet MS, Tahoma, Segoe UI, DejaVu Sans Condensed, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1
  desk-menu-name:
    fontFamily: "Trebuchet MS, Tahoma, Segoe UI, DejaVu Sans Condensed, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.2
  desk-screen:
    fontFamily: "Trebuchet MS, Tahoma, Segoe UI, DejaVu Sans Condensed, sans-serif"
    fontSize: "clamp(38px, 7vw, 68px)"
    fontWeight: 700
    lineHeight: 1
rounded:
  tag: "4px"
  base: "6px"
  inset: "8px"
  panel: "10px"
  pill: "999px"
  desk-control: "3px"
  desk-chrome: "8px"
  desk-start-cap: "11px"
spacing:
  gutter: "20px"
  container: "1200px"
  header: "68px"
  section: "clamp(96px, 11vw, 148px)"
  section-head: "clamp(40px, 5vw, 64px)"
  card-gap: "24px"
  desk-taskbar: "30px"
  desk-taskbar-touch: "40px"
  desk-titlebar: "30px"
  desk-menubar: "22px"
  desk-statusbar: "23px"
  desk-frame: "4px"
  desk-window-max: "1240px"
  desk-icon-cell: "84px"
components:
  button-primary:
    backgroundColor: "{colors.sky-link}"
    textColor: "{colors.night-river}"
    rounded: "{rounded.base}"
    padding: "13px 22px"
  button-primary-hover:
    backgroundColor: "{colors.sky-link-strong}"
  button-ghost:
    backgroundColor: "{colors.night-river}"
    textColor: "{colors.mist-text}"
    rounded: "{rounded.base}"
    padding: "13px 22px"
  chip:
    textColor: "{colors.muted-text}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  chip-selected:
    backgroundColor: "{colors.sky-link}"
    textColor: "{colors.night-river}"
    rounded: "{rounded.pill}"
  tag:
    backgroundColor: "{colors.panel-raised}"
    textColor: "{colors.mist-text}"
    rounded: "{rounded.tag}"
    padding: "4px 10px"
  badge:
    backgroundColor: "{colors.sky-link}"
    textColor: "{colors.night-river}"
    rounded: "{rounded.tag}"
    padding: "1px 8px"
  project-card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
  project-card-body:
    padding: "18px 22px 22px"
  project-card-title:
    textColor: "{colors.moon-text}"
    typography: "{typography.title}"
  cover:
    backgroundColor: "{colors.panel-raised}"
  player-card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
  facts-box:
    backgroundColor: "{colors.night-river}"
    rounded: "{rounded.inset}"
    padding: "20px"
  modal:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.mist-text}"
    rounded: "{rounded.panel}"
  email-button:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.moon-text}"
    rounded: "{rounded.base}"
    padding: "16px 24px"
  social-button:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.mist-text}"
    rounded: "{rounded.base}"
    height: "40px"
    padding: "0 14px 0 12px"
  toast:
    backgroundColor: "{colors.panel-raised}"
    textColor: "{colors.moon-text}"
    rounded: "{rounded.base}"
    padding: "12px 20px"
  fp-mark:
    backgroundColor: "{colors.night-river}"
    textColor: "{colors.sky-link}"
  desk-window:
    backgroundColor: "{colors.desk-frame}"
    rounded: "{rounded.desk-chrome}"
    padding: "0 4px 4px"
  desk-window-view:
    backgroundColor: "{colors.night-river}"
  desk-titlebar:
    backgroundColor: "{colors.desk-title-blue}"
    textColor: "{colors.desk-paper}"
    typography: "{typography.desk-window-title}"
    height: "30px"
    padding: "0 5px 0 7px"
  desk-titlebar-inactive:
    backgroundColor: "{colors.desk-inactive}"
  desk-control:
    backgroundColor: "{colors.desk-title-blue}"
    rounded: "{rounded.desk-control}"
    size: "21px"
  desk-control-close:
    backgroundColor: "{colors.desk-close-red}"
    rounded: "{rounded.desk-control}"
    size: "21px"
  desk-menubar:
    backgroundColor: "{colors.desk-face}"
    textColor: "{colors.desk-ink}"
    typography: "{typography.desk-ui}"
    height: "22px"
  desk-menu-item-hover:
    backgroundColor: "{colors.desk-select}"
    textColor: "{colors.desk-paper}"
  desk-dropdown:
    backgroundColor: "{colors.desk-paper}"
    textColor: "{colors.desk-ink}"
    width: "200px"
    padding: "2px"
  desk-statusbar:
    backgroundColor: "{colors.desk-face}"
    textColor: "{colors.desk-ink}"
    typography: "{typography.desk-ui}"
    height: "23px"
  desk-dialog-button:
    backgroundColor: "{colors.desk-paper}"
    textColor: "{colors.desk-ink}"
    rounded: "{rounded.desk-control}"
    height: "23px"
    width: "75px"
    padding: "0 12px"
  desk-start-button:
    backgroundColor: "{colors.desk-start-green}"
    textColor: "{colors.desk-paper}"
    typography: "{typography.desk-start}"
    rounded: "{rounded.desk-start-cap}"
    padding: "0 20px 1px 9px"
  desk-taskbar:
    backgroundColor: "{colors.desk-taskbar}"
    height: "30px"
  desk-task:
    backgroundColor: "{colors.desk-taskbar}"
    textColor: "{colors.desk-paper}"
    rounded: "{rounded.desk-control}"
    width: "210px"
    padding: "0 9px"
  desk-task-active:
    backgroundColor: "{colors.desk-frame-dark}"
  desk-tray:
    backgroundColor: "{colors.desk-tray}"
    textColor: "{colors.desk-paper}"
    padding: "0 12px 0 11px"
  desk-start-menu:
    backgroundColor: "{colors.desk-paper}"
    rounded: "{rounded.desk-chrome}"
    width: "400px"
  desk-start-menu-places:
    backgroundColor: "{colors.desk-start-places}"
    textColor: "{colors.desk-start-places-ink}"
  desk-icon:
    textColor: "{colors.desk-paper}"
    typography: "{typography.desk-ui}"
    width: "84px"
  desk-icon-selected:
    backgroundColor: "{colors.desk-select}"
    textColor: "{colors.desk-paper}"
  desk-balloon:
    backgroundColor: "{colors.desk-balloon}"
    textColor: "{colors.desk-ink}"
    rounded: "{rounded.desk-chrome}"
    width: "300px"
    padding: "9px 28px 11px 11px"
---

# Design System: Francisco Peret — Portfolio

## Overview

**Creative North Star: "The Program Already Running"**

The system has two layers. The outer layer, the frame (`index.html`, `css/escritorio.css`, `js/escritorio.js`, `assets/fondo-escritorio.svg`), is an original early-2000s desktop: a hand-drawn sky-and-hill wallpaper, glossy blue window chrome, beige menu and status bars, a green start button, a blue taskbar and tray. The inner layer, the site (`portfolio.html`, `css/style.css`, `js/main.js`), is the dark night-sea portfolio, loaded unchanged in the frame's one window as `portfolio.html?ventana`. The frame wraps the site; it never restyles it. The site also works on its own as `portfolio.html`.

The frame is a program already running: the window is open at first paint, maximised or nearly so, showing the site's hero with nothing in front of it. Everything around it (desktop icons, the start menu and its cascading games list, the window's menus, the tray, the status bar) is a shortcut into that same scrolling page or into the site's own project modal. Nothing has to be opened to be read. The frame is light, glossy and dense in the manner of its era (12px Tahoma, 1px bevels, gradient sheens); the site keeps its dark, calm, generous voice inside. The FP mark (a Night River square with a Sky stroke and Sky "FP") is the bridge: it is the only frame artwork drawn in the site's palette, and it sits on the start button, the window's title bar and its task button.

Everything in the frame is original. The wallpaper, the 48px icons, the window controls and the start mark are drawn in SVG for this portfolio; there is no operating-system logo, no stock wallpaper photograph and no real product name. The grass of the wallpaper carries the site's own wave lines (two summed sines, period 1440), so the outer world is drawn with the inner world's line.

**Key Characteristics:**
- Two layers: a light, glossy early-2000s desktop frame around the unchanged dark night-sea site.
- The window is open on arrival with nothing over it; no splash, no file to open.
- Glossy multi-stop gradients for chrome (title bar, start button, taskbar, tray), flat beige for menu and status bars.
- One selection colour, Selection Blue, for every hover, focus and selected state in the frame.
- Tahoma 12px for UI, Trebuchet MS bold for titles, italic bold Trebuchet for "inicio" and the welcome word.
- Hand-drawn 48px SVG icons with top sheen; the wallpaper's grass carries the identity's wave lines.
- The FP mark (Night River + Sky) is the one place the site's palette appears in the frame chrome.

### The Site Inside the Window

**Site North Star: "The Night-Sea Boot Sequence"**

The materials are Francisco's itch.io page (franpe.itch.io): a deep night-navy ground, thin pale-blue wave lines, a line-drawn mate gourd, pale blue-grey Outfit type and a small diamond. The composition is not the itch page. It is a game booting up: a title screen over a live sea of lines, its text set as one block centred on the screen but left-aligned inside, which the scroll tilts into perspective until the player card is dealt up out of the water and a HUD prompt invites the player in. The rest of the page keeps that editorial left axis: thin headings that slide up from a mask with a rule running out to a diamond, and boxed project cards that tilt and sink under the cursor like physical cards.

Density is calm and generous, on one strong left axis. Display type is thin (Outfit 200) and very large; informational and interactive type is 400–600. Structure is drawn with 1px hairlines and tonal panels. Line work in the single sky-blue accent is the decoration: the sea, the mate, rules, diamonds. Light is not a surface treatment; it exists only where the cursor is (the sea's cursor light, the Contacto light, the card glare). Screenshots and video are the proof and carry the most colour.

Dark only, by the user's decision. The user's revision-2 direction rejects reproducing the itch banner layout and the centred-hero template; the near-black + neon-lime developer palette remains an anti-reference.

**Key Characteristics:**
- Night-navy ground, tonal panels, 1px hairlines; one sky-blue accent; gold and green for status only.
- Outfit throughout: 200 for display and headings, 300 for leads and sub-heads, 400–600 for UI.
- Two axes, no more: inside the intro, the centred text block's left edge (title, scroll cue, dealt Ficha and HUD prompt all start on it); everywhere else, the container's left edge (section headings, filters, grids).
- A live canvas sea in real perspective with drift, depth fog and a cursor light; SVG wave layers elsewhere.
- Diamond (◆) from one SVG token: rule terminals, nav marker, bullets, HUD prompt, timeline nodes, mate gems.
- Boxed cards (Panel, hairline, 10px) that tilt and sink toward the cursor on a spring, with a screen-blended glare.
- Motion is slow and eased, scrubbed by scroll where it narrates, paused offscreen, and removed under reduced motion.

## Colors

Two palettes that do not mix: the frame's saturated era blues, greens and beiges, and the site's single cool night family. They meet only at the FP mark and at the window's view ground.

### Frame Palette (desktop)

#### Primary
- **Selection Blue** (`desk-select`): the frame's one interaction colour. Hovered, focused and expanded menu-bar items, dropdown items, start-menu items, flyout items; the selected desktop icon's label; the rubber-band selection rectangle (1px border, fill at 28%); text selection.
- **Frame Blue** (`desk-frame`) and **Frame Dark** (`desk-frame-dark`): the 4px window frame (shading to `#0838c8` at the outer 4px) and its 1px outer ring.
- **Title Blue** (`desk-title-blue`): the core stop of the title-bar gradient and the window controls; the full sheen is the `bar` gradient in the sidecar.
- **Inactive Blue** (`desk-inactive`): the frame and title bar of an unfocused window, with title text `#dfe8fb` and controls at 75% opacity.

#### Secondary
- **Start Green** (`desk-start-green`): the core of the start button's glossy gradient; pressed it darkens to the `start-down` gradient.
- **Taskbar Blue** (`desk-taskbar`) and **Tray Blue** (`desk-tray`): cores of the taskbar and the lighter tray gradients; the tray is divided by a `#0b3a9c` line with a `#22b8fb` inner highlight.
- **Close Red** (`desk-close-red`): the close control's gradient core and the balloon close button on hover. It is the only red in the chrome.

#### Tertiary
- **Button Amber** (`desk-button-hover`): the hover rim of dialog buttons (an inset gold bottom edge with `#fbd889` sides).
- **Band Orange** (`desk-band-orange`): the 2px fading line under the start-menu header; the welcome screen's lower band uses the same family (`#f3a04c` to `#ffc27f`).
- **Status Green** (`desk-status-green`): the glossy availability dot in the tray and status bar (gradient `#a8f0b8` to `#23963e`, ringed `#1b7a33`).

#### Neutral
- **Face Beige** (`desk-face`): menu bar, status bar, message-dialog body. **Face Line** (`desk-face-line`): dropdown borders and separators; status cells are sunken with `#a5a28f` top-left and white bottom-right edges.
- **Paper** (`desk-paper`) and **Ink** (`desk-ink`): dropdowns, start menu body and flyout are white with black 12px text; frame text on blue is always white.
- **Places Blue** (`desk-start-places`, divided by `desk-start-places-line`, ink `desk-start-places-ink`): the start menu's right column, bold navy labels.
- **Subtext Grey** (`desk-subtext`): the second line of start-menu items.
- **Balloon Cream** (`desk-balloon`): tray balloon fill, 1px black border, links in **Balloon Link** (`desk-link`).
- **Wallpaper Sky** (`desk-sky`) and **Wallpaper Hill** (`desk-hill`): the desktop's fallback fill under the wallpaper and the mid tones of the SVG (sky `#1d5ccc` → `#cfe7fa`, front hill `#8bd14b` → `#235f17`).
- **Shutdown Navy** (`desk-shutdown`) and **Welcome Blue** (`desk-welcome`): the shut-down dialog's bands and the welcome screen's field (with the `#00309c` bands).

#### The Bridge
- **Night River** (`night-river`) and **Sky Link** (`sky-link`) appear in the frame only as the FP mark and as the ground behind the window's iframe and the flyout's project thumbnails, so a loading window is already the site's colour.

#### Named Rules
**The Selection Blue Rule.** In the frame, every hovered, focused or selected row (menu items, dropdown items, start-menu and flyout items, desktop icon labels) is a Selection Blue fill with white text. Glossy chrome (window controls, start button, task button) answers hover by brightening, not by changing colour.

**The Bridge Rule.** The site's palette enters the frame only through the FP mark and the Night River ground behind the window and thumbnails; the frame enters the site only as the in-window classic scrollbar.

### Site Palette (portfolio.html)

A single cool family: night-navy grounds, blue-grey text, one sky-blue accent, with gold and green held for status.

#### Primary
- **Sky Link** (`sky-link`): the only accent. Primary button and selected chip fills, the typed hero role, HUD prompt, active tab and tab indicator, card "Ver proyecto" link, timeline period and nodes, sea and wave strokes, mate gems and steam, focus outline, selection, header progress hairline, caret.
- **Sky Link Strong** (`sky-link-strong`): primary button hover and the bright core of the card glare.
- **Sky Line** (`sky-line`): Sky at 50%, the colour of rules: the section rule that runs to the diamond, the hero role's hairline lead-in, the toast border.

#### Tertiary
- **Ember Gold** (`ember-gold`): status dot for "en desarrollo" work (the cover badge on those cards in the main grid).
- **Online Green** (`online-green`): the pinging "open to work" dot in the Ficha.

#### Neutral
- **Night River** (`night-river`): page ground, ghost and icon-button fills, ink on Sky fills, timeline node fill, facts box, the hero text scrim (at 72% fading to 40%).
- **Night River Alt** (`night-river-alt`): alternating section band (Habilidades, Sobre mí), bounded by hairlines at 45%.
- **Night River Deep** (`night-river-deep`): footer.
- **Panel** (`panel`): project cards, the Ficha, modal, email button.
- **Panel Raised** (`panel-raised`): covers before load, avatar and photo, tags, toast, gallery thumbs.
- **Hairline** (`hairline`): every border and divider; **Hairline Hover** (`hairline-hover`) for unselected chip hover and inline link underlines.
- **Moon Text** (`moon-text`): headings, the hero name, card titles, names, values.
- **Mist Text** (`mist-text`): body copy and the "Hola, soy" greeting.
- **Muted Text** (`muted-text`): leads, sub-heads, taglines, nav at rest, details.
- **Faint Text** (`faint-text`): meta lines, uppercase field labels, footer, hints, the scroll cue.

Placeholder art tints each project by its own `color` from the data file mixed 12% into Panel, with a static wave field in that colour. Those hues are content, not palette.

#### Named Rules
**The One Sky Rule.** Sky Link is the only hue for emphasis, line work and interaction. Gold and green appear only as status dots; the Konami confetti is an easter egg, not a precedent.

**The Hairline Rule.** Borders are 1px Hairline. Hover and selection move the border toward Sky (cards to Sky at 45%); they never thicken it.

## Typography

### Frame Type (desktop)

**UI Font:** Tahoma (with Segoe UI, Verdana, Geneva, DejaVu Sans Condensed, sans-serif).
**Title Font:** Trebuchet MS (with Tahoma, Segoe UI, DejaVu Sans Condensed, sans-serif).
**Fallback Font:** DejaVu Sans Condensed, self-hosted in 400 and 700 (`@font-face` with `local()` first, then `assets/fonts/dejavu-sans-condensed.woff2` and `-bold.woff2`, Latin-1 subsets of about 13 KB, `font-display: swap`; Bitstream Vera licence in `assets/fonts/DejaVu-LICENSE.txt`). It is downloaded only where none of the era families exists (Android, Linux); on Windows no font request is made. It is the frame's only web font.

**Character:** The era's own system pairing, used as the world's native material: small, crisp Tahoma for every control, bold Trebuchet for anything that names a window or a moment.

#### Hierarchy
- **Screen** (`desk-screen`, italic 700, clamp(38px, 7vw, 68px), 1): the "bienvenido" word on the welcome screen. The "Gracias por la visita." line of the off screen is 28px/1.3 regular.
- **Start** (`desk-start`, italic 700, 18px; 20px on touch layouts): the "inicio" label, white with a soft dark text shadow.
- **Menu Name** (`desk-menu-name`, 700, 15px): the name in the start-menu header; the shut-down header is 16px regular.
- **Window Title** (`desk-window-title`, 700, 13px, 0.2px tracking): title bars, white with a `#0b2a8f` 1px text shadow (none when inactive).
- **UI** (`desk-ui`, 400, 12px/1.4): menus, items, status bar, task buttons, desktop icon labels (with a black text shadow on the wallpaper), dialogs, balloon (700 title), clock in tabular figures. Start-menu right-column labels are 700.
- **Small** (`desk-small`, 400, 11px): start-menu item descriptions and the header role line.

#### Named Rules
**The Native Type Rule.** Tahoma and Trebuchet (with the DejaVu Sans Condensed fallback) belong to the frame only; Outfit belongs to the site only. Neither crosses the window edge. New frame text uses the `--ui` or `--title` stack, never a bare family, so the fallback always applies.

### Site Type (portfolio.html)

**Display Font:** Outfit (with system-ui, sans-serif), Google Fonts variable 200–700.
**Body Font:** Outfit.
**Label/Mono Font:** ui-monospace, Cascadia Mono, Consolas; only for `kbd` keys.

**Character:** One geometric family; contrast comes from weight and size, never from pairing. The thin display reads as a game title; medium weights do the UI work.

#### Hierarchy
- **Display** (200, clamp(3.2rem, 7vw, 6rem), 0.98, -0.02em): the hero name, one word per masked line, the last line indented 1.5em ("Francisco" / "Peret"). Above it the greeting "Hola, soy" is 200 at clamp(1.5rem, 2.4vw, 2.1rem) in Mist. Under 560px the name is clamp(2.7rem, 14vw, 3.6rem) with a 1em indent. Contacto's "¿Hablamos?" uses the same voice at clamp(3rem, 8vw, 6rem).
- **Headline** (200, clamp(2.3rem, 5vw, 4rem), 1.15, -0.015em): section headings, left-aligned, followed by the rule.
- **Subhead** (300, clamp(1.4rem, 2.6vw, 1.75rem)): timeline entries. The same step clusters the about opening line (300, clamp(1.35rem, 2.3vw, 1.7rem), 1.4) and the modal title (300, clamp(1.9rem, 4vw, 2.6rem)).
- **Role** (400, clamp(1.1rem, 1.8vw, 1.35rem), Sky): the typed hero role behind a 40px hairline and before a blinking caret. The HUD prompt is the same voice at 1.05rem, 0.04em.
- **Title** (400, 1.3rem, 1.25, Moon): project card titles; Ficha name 1.25rem; skill names 1.22rem.
- **Lead** (300, 1.125rem): hero lead (46ch), section sub-line (1.08rem, 58ch), Contacto line (1.15rem, 46ch).
- **Body** (400, 1.0625rem, 1.65): running copy; about text 64ch, timeline detail 60ch. Card taglines and Ficha values sit at 0.98rem.
- **Meta** (400, 0.84–0.92rem, Faint): card context line, genre lists, hints, footer, status line.
- **Label** (500, 0.7–0.78rem, 0.1–0.14em, uppercase): field names inside components (Ficha stats, facts, about blocks, modal step hints, cover badges, the Ficha bar title) and the hero scroll cue (0.75rem, 0.22em). Labels name a field; they never sit above a section heading.

#### Named Rules
**The Thin Title Rule.** Anything read as a title (hero name, section headings, Contacto) is Outfit 200. Weight rises only as text becomes informational or interactive.

**The Masked Line Rule.** Display and headline text enter by sliding up from behind their own mask (`overflow: clip`), never by fading letters or blurring in.

## Layout

### Frame Layout (desktop)

The desktop fills the viewport above a fixed taskbar (`desk-taskbar`, 30px). The wallpaper is `cover`, anchored centre-bottom so the hill always shows. Desktop icons sit in a column grid from the top-left (84px cells, 76px rows, filling downward then into a second column); the recycle bin sits bottom-right, 6px in.

**The window.** On arrival it is placed 100px from the left (clear of the icon column), up to `desk-window-max` (1240px) wide while leaving 96px on the right for the recycle bin, centred in what remains, 12px from the top and 16px above the taskbar. Under 1100px wide it opens maximised (frame, corners and shadow removed, title bar square). It can be dragged by the title bar (always keeping 90px on screen), resized from the status-bar grip (minimum 480 × 320), maximised, minimised to its task button and closed; the iframe ignores the pointer while dragging or resizing. Its inner stack is title bar 30px, menu bar 22px, the site, status bar 23px; the status bar can be hidden from "Ver".

**Start menu.** 400px wide (max 100vw) above the taskbar at the left: a 64px blue header with photo, name and role; two equal columns (programs on white, places on Places Blue); a 42px blue footer with "Apagar". "Todos los juegos" opens a 290px flyout from the column split listing every project with a 30 × 20 thumbnail, scrolling if taller than the viewport.

**Phones and short screens** (`max-width: 759px` or `max-height: 499px`): the taskbar is 40px plus the bottom safe area; the window always fills the desktop with a 38px title bar (plus top safe area), 28px controls, and no maximise control, menu bar or status bar. The icons become a 4-column grid with 46px icons, revealed by minimising. The task button stretches (max 230px), the tray status dot hides, the flyout spans the menu width above the footer, the balloon spans the screen, and the welcome screen stacks.

### Site Layout (portfolio.html)

One container, `min(1200px, 100% - 40px)`, and one left axis. Sections pad clamp(96px, 11vw, 148px) vertically and alternate with the Night River Alt band. Every section head is a two-column grid: the heading at auto width, then a rule (min 48px) filling the rest of the line to a diamond at the container's right edge; a sub-line can span below. Gap to content clamp(40px, 5vw, 64px). The fixed header is 68px and drives `scroll-padding-top`.

**Hero (intro).** Full-bleed sea under a single column, `--block` 540px wide, centred in the container (`--block-left` = max(20px, 50% − 270px)); text stays left-aligned inside it: title and role, then lead, actions and socials. A centred elliptical scrim (Night River 72% → 35% at 55% → clear at 80%) keeps the block readable over the lines. The mate is a small companion, clamp(96px, 9vw, 140px), absolutely placed in the bottom-right corner of the container (9vh up). A scroll cue (a 1px line with a travelling Sky segment and "Bajá") sits bottom-left on the block's left edge. The sea fades out from 62% to 98% of the stage height.

**Pinned intro (≥900px wide and ≥620px tall, motion allowed).** The section becomes 260vh with a sticky 100vh stage that the scroll scrubs. End frame is a player-select screen: the Ficha on the block's left edge at 22% from the top, as wide as the block (min(540px, 100% − 40px)), its head stacked over a 2×2 stats grid and its status on its own row; the mate staying in its bottom-right corner; and the "◆ Ver proyectos ◆" HUD prompt at the bottom on the block's left edge, 30px up. Below the threshold the intro is not pinned: the Ficha follows the hero in flow (max 1040px, 72px below) and the sea still tilts with scroll up to 80%.

**Project grid.** Flex-wrap with `--cols` columns: 3 at 24px gap. Projects "en desarrollo" share the grid (first in the data order, with a gold cover badge) and have their own "En desarrollo" filter chip; there is no separate WIP section. Partial last rows stay left-aligned.

Breakpoints, as built:
- **1100px**: in the pinned end frame the Ficha body stacks (head above stats).
- **1000px**: the grid goes to 2 columns.
- **899px / 900px**: the pin threshold. Below it the hero is one column, the mate is 84px in the bottom-right corner of the hero block, beside the actions and socials; the scroll cue hides; the Ficha narrows to 560px and stacks with a 2×2 stats grid; about and Contacto stack, with the Contacto mate (110px) above the heading.
- **820px**: nav collapses behind a two-bar button into a dropdown panel; the nav diamond is dropped.
- **720px**: main grid 1 column; skills 1 column; tabs wrap without the hairline; modal is full-screen with a single-column body.
- **560px**: smaller hero name and indent; section head gap 16px; the Ficha status wraps to its own row.

**Inside the window** (`html.in-window`, set by `?ventana`): the cursor light and card tilt are off (`canTilt` false), the mate moves to the top right beside the name at ≤899px (`top: header + 28px`, right 20px; 64px wide at right 14px under 560px) so it does not land on the links in a short window, and on fine pointers the page takes the frame's classic scrollbar (see Components). Everything else is the standalone site.

## Elevation & Depth

### Frame Depth (desktop)

The frame's depth is the era's: glossy vertical gradients with an inset white top highlight (`inset 0 1px 0 rgb(255 255 255 / 0.35)`), 1px bevels (white on one side, darker on the other) for raised and sunken cells, and soft black drop shadows under floating things. Inactive and pressed states darken or desaturate rather than move.

#### Shadow Vocabulary
- **Window** (`box-shadow: 0 0 0 1px #0a2f9e, 4px 8px 26px -6px rgb(0 0 0 / 0.45)`): the open window; inactive `0 0 0 1px #5e7cc6, 4px 8px 26px -10px rgb(0 0 0 / 0.35)`; none when maximised.
- **Start menu** (`box-shadow: 2px -2px 8px rgb(0 0 0 / 0.45)`).
- **Menu drop** (`box-shadow: 2px 2px 3px rgb(0 0 0 / 0.35)`): menu-bar dropdowns; the flyout uses `2px 2px 5px rgb(0 0 0 / 0.45)`.
- **Balloon** (`box-shadow: 3px 3px 6px rgb(0 0 0 / 0.3)`).
- **Shut-down dialog** (`box-shadow: 4px 6px 20px rgb(0 0 0 / 0.5)`).
- **Start button** (`box-shadow: inset -2px -1px 3px rgb(0 0 0 / 0.25), inset 0 1px 0 rgb(255 255 255 / 0.35), 2px 0 3px -1px rgb(0 0 0 / 0.45)`); pressed `inset 1px 2px 4px rgb(0 0 0 / 0.45)`.
- **Icon lift** (`filter: drop-shadow(1px 2px 1px rgb(0 0 0 / 0.35))`): desktop icons on the wallpaper, with a `1px 1px 1px #000` label shadow.

#### Named Rules
**The Era Gloss Rule.** Frame chrome is lit from above: multi-stop vertical gradients with a white inset top line. Flat fills are reserved for the beige face, white menus and the cream balloon.

### Site Depth (portfolio.html)

Depth is tonal first: ground, alt band, panel and raised panel step up in lightness and are separated by hairlines. Shadows exist only under things that are lifted or floating, and are always soft, black, large-offset and negative-spread. The second depth system is literal 3D: the sea is a projected plane, and cards rotate and sink in perspective toward the cursor. Light is a third, interactive layer, screen-blended and present only under the pointer.

#### Shadow Vocabulary
- **Dealt card** (`box-shadow: 0 40px 80px -40px rgb(0 0 0 / 0.85)`): the Ficha, lifted off the sea.
- **Card hover** (`box-shadow: 0 34px 64px -34px rgb(0 0 0 / 0.85)`): project cards while the cursor tilts them.
- **Dialog** (`box-shadow: 0 40px 80px -24px rgb(0 0 0 / 0.75)`): the project modal over a `rgb(6 12 22 / 0.8)` backdrop.
- **Toast** (`box-shadow: 0 18px 40px -18px rgb(0 0 0 / 0.8)`).
- **Menu drop** (`box-shadow: 0 24px 40px -24px rgb(0 0 0 / 0.6)`): mobile nav panel.
- **Play button** (`box-shadow: 0 12px 30px -8px rgb(0 0 0 / 0.6)`): the round video-facade button.

The scrolled header is translucent ground (`rgb(13 24 40 / 0.86)`) with a 12px backdrop blur and a hairline: the one glass surface.

#### Named Rules
**The Cursor Light Rule.** Light only exists under the pointer: the sea's cursor light (a soft Sky halo plus brightened strokes), the Contacto light (820px radial, screen blend), the card and Ficha glare (420px radial, screen blend). At rest nothing glows; no coloured shadows, outer glows or neon. All of it is off without a fine pointer or with reduced motion.

**The Dark Shadow Rule.** Shadows are black, soft and negative-spread, and only under lifted or floating things.

## Shapes

### Frame Shapes (desktop)

Rounded only where the era rounded: 8px top corners on windows, the start menu and the balloon (all four on the balloon, which has a tail drawn from two border triangles, bottom-right above the tray); 3px on window controls, task buttons, dialog buttons and the balloon close; the start button is a pill cut flat on the left (`0 11px 11px 0`); the shut-down dialog 6px; the photo icon 4px with a 2px white border. Everything else is square: menu bar, dropdowns, status cells, flyout. Status dots are circles. The FP mark is a rounded square (rx 5 on a 24 grid) with a 1.6 Sky stroke. Window controls are 21px squares with a 1px white border and 13px white glyphs (minimise bar, maximise and restore boxes, a round-capped close X).

### Site Shapes (portfolio.html)

Gentle corners on a small scale: 4px for tags, badges, kbd and thumbs; 6px base for buttons, icon buttons, social buttons, the brand mark, avatar and toast; 8px for the inset facts box; 10px for every panel (project cards, Ficha, modal, about photo); pills only for filter chips. Status dots and the play button are circles. The modal loses its corners full-screen under 720px.

The diamond is the one geometric motif, drawn from a single 8×8 SVG token in Sky: the right terminal of every section rule, the nav active marker (7px), skill and checklist bullets and HUD prompt flanks (8px). Timeline nodes are 13px outlined squares rotated 45°; the mate's gems are five small diamonds; the Konami confetti is rotated squares.

Rules are 1px Sky Line from the heading to the diamond. Covers are 16:9, clipped by the card and separated from its body by a hairline.

## Components

### Frame Components (desktop)

#### Window (signature)
The one window. A 4px Frame Blue border with 8px top corners and the window shadow; the 30px title bar carries the 16px FP mark, the bold title and three controls (blue minimise and maximise, red close; hover brightens 1.15 on fine pointers, press darkens 0.85, disabled 50%). Unfocused, everything fades to Inactive Blue. The view behind the iframe is Night River. Maximised, the frame, corners and shadow disappear.

#### Menu Bar and Dropdowns
Beige 22px bar: Archivo, Ver, Ir a, Favoritos, Ayuda. Items are 12px with 7px side padding; hover, focus and open are Selection Blue with white text. Dropdowns are white, min 200px, 1px Face Line border, menu-drop shadow; rows are 12px with an 18px lead slot (16px icon or a 12px check), separated by 1px Face Line rules.

#### Status Bar
Beige 23px bar with a white top edge; sunken cells (a flexible main cell naming the section in view, a side cell) and a 14px dotted grip for resizing.

#### Dialog Button
The era's push button: 75 × 23px minimum, 3px, 1px `#003c74` border, white-to-`#e3e0d5` gradient, 12px black text. Hover adds the amber inset rim; focus a 1px dotted inner outline with a blue inset rim; press inverts the gradient.

#### Message Dialog
A native `dialog` built from the window parts (title bar with only the close control) over a transparent backdrop: Face Beige body with a 34px icon beside the text, centred dialog buttons. Width min(400px, 100vw − 24px).

#### Start Button
Green glossy pill flat on the left, the 20px FP mark and italic bold "inicio". Expanded, it sinks into the darker `start-down` gradient with an inset shadow; hover brightens 1.08 on fine pointers; focus a dotted white inner outline.

#### Taskbar, Task Button and Tray
The taskbar is the blue `taskbar-bg` gradient. The window's task button is 210px, 3px, a lighter blue gradient with bevel highlights, 16px FP mark and an ellipsised title; active (window focused) it presses into a darker inset blue. The tray is the lighter `tray-bg` gradient: an 11px status dot button (opens the availability balloon) and a 12px clock in tabular figures with the long date as its title.

#### Start Menu (signature)
White panel with 8px top corners and a `#0b3a9c` border. Header band with the 48px photo, bold name and role, underlined by the orange band line. Left column: section shortcuts with 30px icons, bold 12px label and 11px grey description; right column on Places Blue with 22px icons and bold navy labels. "Todos los juegos" (bold, centred) opens the flyout on hover after 120ms (closing after 300ms) or on click; flyout rows are a 30 × 20 thumbnail plus the project name and open the site's project modal. Footer band with "Apagar" (hover is white at 16%).

#### Desktop Icon
84px wide: a 40px hand-drawn icon over a white 12px label with a black text shadow. One click opens; on fine pointers the label underlines on hover (single-click mode). Selected or focused, the icon is tinted blue and the label takes a Selection Blue fill (focus adds a dotted white outline). Icons drawn for this desktop: folder with a project cover peeking out, red toolbox, mortarboard with a gold tassel, PDF page, envelope, house, recycle bin, info and gamepad badges, the photo, and glossy rounded brand tiles (itch.io, GitHub, LinkedIn, Discord) for the profile links. Each 48px icon is SVG with gradient fills, a darker outline and, on tiles, a white top sheen.

#### Balloon
The tray notice: cream, 1px black border, 8px corners, tail bottom-right, 300px wide (full width on phones), 700 title with a 16px icon or the status dot, a 16px close that turns red on hover. It rises 6px in over 220ms and clears after 9s (availability 10s). It never shows on arrival; it answers the tray dot, closing the window, and the secret code.

#### Shut Down, Off and Welcome Screens
"Apagar" greys the desktop and taskbar (`grayscale(1) brightness(0.85)` over 1.4s) under a 340px shut-down dialog: navy header and footer bands, a blue gradient body with three 36px options. Off is a black full-screen dialog with a 28px Trebuchet thank-you, the email and a bordered power-on button. Restarting plays the welcome screen (Welcome Blue field between 78px navy bands with fading light lines, italic "bienvenido", a 1px divider, photo and name) for 1.5s or until clicked; it plays only after a restart, never on arrival.

#### FP Mark (bridge)
A 24-unit rounded square in Night River with a Sky stroke and Sky bold Tahoma "FP". Used at 16px in the title bar and task button and 20px on the start button.

#### Classic Scrollbar (in-window)
Applied to the site only inside the window and only on fine pointers: 17px, track a pale beige gradient (`#ebeae2` → `#fbfbf8` → `#f1f0ea`), thumb and arrow buttons a pale blue gradient (`#cbd9fb` → `#b1c7f6`) with a `#9fb6ee` border, 3px corners and white inset bevel; the thumb carries a ridged grip and lightens on hover; arrows are `#4d6185` chevrons; press `#a9c0f3`. Touch devices keep the phone's thin scrollbar.

#### Frame Motion
- **Arrival:** the window is shown with no animation (`from: 'none'`).
- **Open / restore:** fade in from scale 0.97, 260ms `cubic-bezier(.2,.8,.3,1)`; from the task button it flies from the task button's box (240ms, same curve).
- **Minimise:** flies to the task button and fades to 0.2, 240ms `cubic-bezier(.4,0,.7,1)`; hidden by `visibility` so the site keeps its scroll position.
- **Close:** fade and scale to 0.98, 140ms ease-in.
- **Balloon:** 220ms ease-out rise. **Welcome:** 200ms in, 1.5s hold, 450ms out. **Dim:** 1.4s filter.
- **Secret code:** a burst of 56 rotated 9px squares in the frame colours (1.2s); an easter egg, not a precedent.
- **Reduced motion:** all durations 0.01ms; window, balloon and welcome appear without animation; the welcome and burst are skipped.

### Site Components (portfolio.html)

#### Buttons
Quiet, solid, small-radius.
- **Shape:** 6px corners, 13px × 22px, 500 weight, 1rem, icon gap 10px.
- **Primary:** Sky fill, Night River ink; hover to Sky Strong with the arrow nudging 2px down.
- **Ghost:** Night River fill, Hairline border, Mist text; hover turns the border Sky and text Moon. Hidden when no CV is configured.
- **Press:** every pressable scales to 0.97 (chips 0.96, icon squares 0.94–0.95) over 160ms ease-out. Hover styles are gated behind `(hover: hover) and (pointer: fine)`.
- **Email button:** Panel fill, Hairline border, Moon text at clamp(1.02rem, 2.6vw, 1.35rem), Sky copy icon; copies the address and confirms with a toast.
- **Social buttons:** 40px tall, icon plus name (LinkedIn, GitHub, itch.io, Discord, Email), Panel fill, Hairline Hover border, Mist text with a Sky icon and a 2px Deep drop shadow so they read as pressable; hover lifts 2px with a Sky border and Moon text, press sinks into the shadow. They wrap onto a second row on narrow screens.

#### Chips
- **Style:** pill, Hairline border, no fill, Muted text 0.94rem, 8px × 16px.
- **State:** selected (`aria-pressed`) is solid Sky with Night River ink; unselected hover lifts border to Hairline Hover and text to Moon. Filtering replays a 0.4s pop on the shown cards.

#### Tags and Badges
Tags: 4px, Raised Panel, Hairline, Mist 0.86rem, for tool lists. Cover badges: 4px, translucent ground, hairline, uppercase label with a status dot, bottom-left on the cover (cover art often carries its title at the top).

#### Project Card (signature)
A boxed card that behaves like a physical one.
- **Shape:** 10px Panel with a Hairline border; 16:9 cover on top with a hairline beneath; body 18px × 22px × 22px: Moon title, faint context line, muted tagline, dot-separated genre list, Sky "Ver proyecto" link pushed to the bottom. The whole card is one button via a stretched pseudo-element on the title.
- **Tilt and sink:** under a fine pointer, the card rotates up to 5° toward the cursor and sinks 18px (`perspective(1000px) … translateZ(-18px)`), chasing its target on a spring (12% per frame), and springs back on leave. A 420px screen-blended glare follows the cursor; the border goes to Sky at 45%, the card-hover shadow appears, the cover zooms +0.05, the arrow slides 4px.
- **Reveal:** the card rises 48px and fades (0.9s ease-out, staggered per column) while the cover wipes up from the bottom (`clip-path: inset(100% 0 0)` → `inset(0)`, 1.1s in-out).
- **Cover parallax:** where view timelines exist, the cover image is held at 1.12 and drifts −5% → 5% across its pass through the viewport.
- **Focus:** a 2px Sky outline 4px outside the card.
- **Placeholder art:** project-tinted panel, static wave field, title centred in 300.

#### Player Card / Ficha (signature)
"Ficha de jugador": a 10px Panel with the dealt-card shadow and the same tilt (6°, sink 10px) and glare. A top bar (hairline below) carries only a status line with a pinging dot. The body pairs a 60px avatar (static wave field and initials when there is no photo) with name and place, divided by a vertical hairline from a four-column stats list of faint uppercase terms over Moon values. In the pinned end frame its stats are a 2×2 grid whose rows light in sequence.

#### HUD Prompt
"◆ Ver proyectos ◆": Sky text at 1.05rem, 0.04em, between two 8px diamonds, pulsing to 55% opacity every 1.8s like a game's "press start". Only in the pinned intro, bottom-left on the axis; on hover it stops pulsing and underlines.

#### Section Heading
Left-aligned Headline whose text slides up 110% from its mask on reveal (1.1s ease-out), with a 1px Sky Line rule filling the rest of the row to an 8px diamond. Where view timelines exist the rule draws left to right, scrubbed by its own scroll position (entry 30% → cover 42%).

#### Navigation
Fixed 68px header, transparent at top; after 8px of scroll it takes the translucent scrim and a hairline. Brand is a 34px hairline square with initials in Sky beside the name. Links are 0.95rem Muted, Moon on hover and when active; the active section shows a 7px diamond below. A 1px Sky progress hairline under the header fills with page scroll where scroll timelines exist. Under 820px a two-bar button opens a dropdown panel and the bars cross into an X.

#### Tabs
Left-aligned underline tabs: Muted labels, active in Sky, a 2px Sky indicator sliding along the top of a hairline row (0.3s in-out). Panels pop in; skill rows rise in sequence 50ms apart.

#### Skill Rows
Two columns (one under 720px) of rows divided by hairlines: diamond bullet and Moon name, muted detail indented to the name.

#### Timeline
A 1px vertical line fading from Sky to Hairline, 13px outlined diamond nodes on Night River. Entries: subhead title, place in Mist, period in Sky, detail in Muted.

#### About
4:5 portrait in a 10px Raised Panel frame (wave field and 200-weight initials without a photo), then a 300 Moon opening line, muted paragraphs and label-headed tag blocks above a hairline.

#### Contact
Display heading, lead line, email button, faint hint with an underlined link, socials; a second mate (stroke 0.9) draws itself in the right column. Two SVG wave layers drift behind, masked from transparent at 25% to solid at 90%, rising into place on view entry, with the screen-blended cursor light over them.

#### Modal
Native `dialog` up to 980px, 10px, Panel, Hairline, dialog shadow; enters with translateY 16px + scale 0.97 (0.3s), exits in 0.2s. Gallery stage on near-black with 96px 16:9 thumbs (4px) at 55% opacity, active thumb full with a 2px Sky border. Body is main text plus a 280px facts box (8px, Night River, uppercase terms), diamond checklist, full-width actions; previous/next steps are hairline buttons with uppercase hints. Full-screen under 720px.

#### Toast
Bottom-centre, Raised Panel, 6px, Sky Line border, toast shadow; slides up 0.4s, clears after 2.4s.

#### Sea (signature)
A 2D canvas, not an image. The wave function of the itch banner (two summed sines, 1440-unit period) is laid out as a plane 1.9× the stage height in two layers (72 rows and 30 fainter rows, 1px strokes, drifting in opposite directions) and projected in real perspective: rotation 0 → 62° around a horizon at 42% height, depth 1100. Rows thin and fade with distance (fog), lines off the top are culled, and DPR is capped at 2. Under a fine pointer a cursor light (440px Sky halo at 15% plus a 300px gradient that brightens the strokes it crosses) follows the pointer with easing. On load the sea wipes in from the left (clip-path, 1.8s in-out). It stops drawing when offscreen, when the tab is hidden, and never animates under reduced motion.

#### Wave Layers
Generated SVG from the same wave function, used for Contacto (two drifting layers at 200% width, 95–140s, back layer reversed, paused offscreen) and as static fields in placeholders, avatar and photo.

#### Mate (signature)
A generated SVG gourd (120×160) drawn in Mist strokes with round caps: seven `pathLength`-normalised lines draw in 140ms apart (1.5s in-out), then the body fill and details fade in, five Sky diamond gems sit on a dotted band, and two Sky steam wisps loop every 4.2s. Stroke weight is a variable (1.15 hero, 1.5 small hero, 0.9 Contacto, 1.3 small Contacto). The hero mate bobs ±10px and ±1.5° over 7s.

#### Motion Grammar
- **Easing:** ease-out `cubic-bezier(0.23, 1, 0.32, 1)` for entrances, reveals, hovers and press; ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)` for draws and wipes (sea-in, mate lines, cover wipe, tab indicator, scroll cue). The intro scrub uses cubic ease-out and ease-in-out on scroll progress.
- **Load:** title lines rise from their masks 120ms apart from 200ms (1.15s); the role rises at 650ms and types (75ms per letter, 35ms delete, 1.9s hold); lead, actions and socials rise from 750ms, 90ms apart; the cue fades in at 1.6s.
- **Pinned intro timeline (scroll progress p):** sea tilt 0–0.62; title lifts 10vh and scales to 0.88 over 0–0.45 and fades over 0.22–0.42; lead and actions rise 90px and fade over 0.16–0.34; HUD prompt fades in over 0.24–0.32; mate stays in its corner and scales to 0.88 (origin bottom-right) over 0.10–0.70; the Ficha is dealt from 50vh below and 40° back over 0.28–0.70, visible from 0.32–0.46; stat rows light from 0.50, 0.05 apart; the cue leaves by 0.06. The typed role freezes whole while scrubbing.
- **Scroll reveal:** `.reveal` fades, rises 24px and unblurs 6px (0.9s ease-out, 80ms stagger), once at 12% visibility.
- **Scroll-driven (behind `@supports (animation-timeline: view())` and reduced-motion no-preference):** header progress, section rule draw, cover parallax, Contacto tide.
- **Reduced motion:** all durations collapse to 0.01ms with one iteration; reveals are shown immediately; the intro is not pinned; the sea is drawn once; no tilt, glare-follow or cursor light; the role does not type; the Konami burst is skipped.

## Do's and Don'ts

### Do:
- **Do** keep the window open on arrival with nothing in front of it; every desktop icon, start-menu item and menu entry jumps the same page or opens the site's own modal.
- **Do** use Selection Blue with white text for every hovered, focused or selected row and icon label in the frame; let glossy chrome brighten on hover instead.
- **Do** light frame chrome from above: multi-stop vertical gradients with a white inset top line, 1px bevels, soft black drop shadows.
- **Do** set frame UI in 12px Tahoma and titles in bold Trebuchet MS through the `--ui` and `--title` stacks (DejaVu Sans Condensed fallback); keep Outfit inside the window.
- **Do** draw new frame icons as original 48px SVG with gradient fills, a darker outline and a top sheen.
- **Do** carry the FP mark (Night River + Sky) wherever the portfolio appears in the frame chrome.
- **Do** keep the site dark only, on Night River, as the user decided.
- **Do** compose on the two axes: left-aligned headings with a Sky Line rule to a diamond on the container edge; in the intro, the centred text block with the Ficha, cue and HUD prompt on its left edge.
- **Do** set titles in Outfit 200 and bring them in from a mask; use 400–600 for UI.
- **Do** draw structure with 1px Hairline borders and tonal steps (ground, alt band, panel, raised panel).
- **Do** box interactive cards as 10px Panels with a hairline, and give them the spring tilt, sink and screen-blended glare under a fine pointer.
- **Do** use the `--diamond` token for bullets, markers and rule terminals.
- **Do** build wave fields from the shared wave function, in perspective on canvas for the hero sea, and stop any animated field when it is offscreen or the tab is hidden.
- **Do** keep a scrim behind any text column that sits over the sea.
- **Do** gate hover, tilt and cursor light behind `(hover: hover) and (pointer: fine)` and give every pressable a 0.94–0.97 press scale.
- **Do** put scroll-scrubbed motion behind `@supports` or a size/motion check and keep all content visible and unpinned without it.

### Don't:
- **Don't** use any vendor's artwork in the frame: no operating-system logo, no stock wallpaper photo, no real product names.
- **Don't** hide content behind files or folders, or put a splash, dialog or balloon over the window on arrival; the welcome screen is for "Reiniciar" only.
- **Don't** restyle the site from the frame; the only in-window changes are the classic scrollbar on fine pointers, the moved mate and tilt and light off.
- **Don't** bring the frame's blues, greens, beiges or Tahoma into the site beyond the in-window classic scrollbar, or Outfit into the frame chrome.
- **Don't** add a light theme to the site; the frame's era chrome is the only light layer, and it stays outside the window.
- **Don't** reproduce the itch banner layout (centre-aligned name between flanking lines, small mate beside it); the itch page supplies materials, not composition. Keep the mate a small corner companion, never the hero's protagonist.
- **Don't** use the near-black + neon-lime developer palette.
- **Don't** add static glows, coloured shadows or neon to the site; light appears only under the cursor, and blur only in the scrolled header.
- **Don't** use Ember Gold or Online Green as decoration; they mark status only.
- **Don't** place uppercase labels above section headings; labels name fields inside components.
