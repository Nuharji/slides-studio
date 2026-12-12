# Changelog

## Unreleased
- Knowunity design: **its own app icon with Pavi**, the new mascot of the Studio AI (a round blue glow ball with big eyes,
  a waving arm and a star on its antenna) on the lilac tile, with the app's letters as a white badge — in the Dock /
  taskbar; in the window Pavi peeks out of the big logo tile (applogo.js, the same in every app).
- The AI is called **Pavi** everywhere: "Send to Agent Studio" now asks for a task for Pavi (agentlink.js).

## 0.14.0 — 2026-12-12
- New: **the layouts are now really built differently**, not just other corners: **Modern** has one bar for menu and
  options and the tools as a dock below the work area; **CLI** puts the menu as a status line at the bottom (like tmux)
  and starts the options bar with a prompt; **Focus** has one slim bar and the tool rail waits at the left edge until you
  point at it; **Mirrored** has the options bar below the work area; **Proton** shows the menus as a list in a sidebar on
  the left, with the big action button on top. **Custom** combines all of it (menu bar top / bottom / sidebar / pill, one
  or two bars, options bar top / bottom, tool rail left / right / bottom / floating, corners „Pill“). The previews in the
  layout picker show the new structure.
- New: **Knowunity** theme and layout, in the style of the Knowunity app: dark night blue with its lilac accent (dark
  letters on lilac), pill buttons standing on a ledge, the menus as a floating pill tab bar at the bottom, the work area
  and panels as big rounded cards, heavy headings. The app logo follows the theme.

## 0.13.0 — 2026-12-08
- New: **LaTeX formulas**. In any text box or table cell, `$…$` sets a formula inside the line and `$$…$$` (or `\[…\]`) on a line of its own; `\$` is a plain dollar sign, and "5$ and 10$" stays text. Insert → Formula (Ctrl+Shift+M, Σ in the tool rail) adds a centered formula box. Double-click shows the LaTeX source to edit; the formula takes the text's color, size and alignment. Rendered offline with MathJax (bundled), also in present mode, the presenter view, PDF and the HTML slideshow.
- PowerPoint export: a text box made only of formulas becomes a sharp picture in the same spot; formulas inside other text stay as their LaTeX source.

## 0.12.1 — 2026-11-30
- Fixed: with many open tabs the right panel / dock no longer gets pushed out of the window (layouts with the panels beside the work area, e.g. Focus, Proton, Custom).

## 0.12.0 — 2026-11-17
- New: theme **Proton** — dark violet-grey with a violet accent, and the app logo in the violet fade of the Proton apps (menu bar, start page, Dock / taskbar).
- New: layout **Proton** — one calm frame: menu, tool bar, rail and side panels share the frame color without lines, the panels sit on the left, the work area is a rounded sheet inside the frame; roomy, no status bar. Works with every theme.

## 0.11.0 — 2026-11-14
- New: the app logo follows the theme — the logo in the menu bar, the big tile on the start page and, while the app runs, the icon in the Dock (macOS) and the taskbar / window icon (Windows, Linux). CLI themes: black with the accent color and an edge in it; High contrast: black and white with a yellow edge; Graphite: gray with the logo in the app's color; GitHub and Sand: a light card; GitHub Dark, Midnight and Dusk: tinted with the theme; Light and Rosé: the light tile. Dark keeps the usual icon.

## 0.10.0 — 2026-11-05
- New: four more CLI themes with other accent colors — CLI Amber, CLI Cyan, CLI Magenta and CLI White (black, monospace, square, like CLI (Terminal), just not green). Choose them like the other themes (Settings → Appearance or Settings menu → Theme).

## 0.9.0 — 2026-11-05
- New: six themes — Midnight (navy, blue), Dusk (plum, violet), Graphite (neutral gray, orange), High contrast (black, white, yellow — easy to read), Sand (warm beige, terracotta) and Rosé (soft pink, raspberry).
- New: two layouts — **Focus** (roomy, no status bar, bars and panels without lines, the tool rail fades until you point at it) and **Mirrored** (panels on the left, tool rail on the right). Choose them in Settings → Appearance (the themes also in the Settings menu).

## 0.8.0 — 2026-11-05
- New: CLI theme and CLI layout. Theme "CLI (Terminal)": black, phosphor green, monospace, square corners. Layout "CLI": monospace font, compact, square and flat (no shadows) — goes with every theme. Choose them in Settings → Appearance (the theme also in the Settings menu). The layout "Custom" also gets the new option Font → Monospace.

## 0.7.0 — 2026-11-05
- New: own theme and layout for this app. Settings → Appearance → "Only for this app": the theme and layout you choose here stay with Slides Studio; "Like Studio Hub" (default) keeps it looking like all Studio apps. Also settable in Studio Hub 1.13 → Theme per app.

## 0.6.1 — 2026-11-03
- Fix (macOS): the app no longer asks again and again for access to your Documents folder (or Desktop, Downloads). The app is now signed as a whole, so macOS can remember your answer. After an update, macOS may ask once more.

## 0.6.0 — 2026-11-03
- New: MCP server. Started with `--mcp`, Slides Studio opens no window and lets Claude, ChatGPT and other MCP clients use it: `deck_read`, `deck_create`. Only .slides files are written, an existing one only with `overwrite`. Setup: see README → MCP.

## 0.5.0 — 2026-10-30
- New: Layouts, next to the themes (Settings → Appearance; shared by all Studio apps, any layout goes with any theme). **Adobe** is the look so far; **Modern** has rounded, floating panels and more room; **Custom** is yours: panels and tool rail left or right, density, corners, floating panels, status bar.

## 0.4.0 — 2026-10-24
- New: Send to Agent Studio (File menu, Ctrl+Shift+A): the deck with a task for Claude — Slides from an outline (a new
  .slides file in the deck's design), Write speaker notes (a copy with notes), Feedback, or your own task. A new deck
  opens here from the card at the bottom right. An unsaved deck goes as its content. Needs Agent Studio 0.8 or later.

## 0.3.3 — 2026-10-24
- New app icon: the tile now fades from dark at the top left to lighter at the bottom right, like the other Studio apps.

## 0.3.2
- The window and taskbar icon is now the app icon (the same picture as the installed app).
- Bold, italic, underline and text alignment moved into the tool rail on the left (like Markdown and Data Studio); they show the selected text's state. The option bar keeps font, size and color.

## 0.3.1
- Shared with all Studio apps (shared.rs / shared.js): theme and language follow the other apps and Studio Hub (also when you switch windows), and file dialogs open in the work folder chosen in Studio Hub.

## 0.3.0
- Same look and controls as the other Studio apps: menu bar with the app tile, option bar, tool rail, document tabs,
  panels on the right (Layouts, Designs, Slide, Notes), status bar with zoom, start screen with recent files.
- The four app themes (Dark, Light, GitHub, GitHub Dark), settings dialog (Ctrl+,) and customizable shortcuts (shortcuts.js).
- Several presentations open at once in tabs; the session (open tabs, settings) is restored on start.
- Texts in src-tauri/i18n/*.json, served by Rust like in the other apps.

## 0.2.0
- Tables: insert from a hover grid, edit cells in place (Tab moves on), add/remove rows and columns, header color.
- Export as PowerPoint (.pptx): text, shapes, pictures (fit/fill/stretch), tables, backgrounds incl. gradients,
  rotation and opacity. Written without libraries (own ZIP + OOXML writer).
- Presenter view: second window with current/next slide, notes, timer and controls (Alt+F5, or P while presenting).

## 0.1.0 — first version
- New app: canvas editor with text, shapes and images; layouts, themes, filmstrip, present mode,
  PDF and HTML slideshow export, undo/redo, autosave recovery, DE/EN.
