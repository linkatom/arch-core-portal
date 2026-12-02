## Why v1 Was Scrapped

The first iteration of this site followed a familiar formula: translucent glass cards, cyan-violet gradients, scattered icons and pill buttons. Looking at it with fresh eyes revealed three problems:

1. **No clear hierarchy** — Arbitrary font sizes and weights forced titles and body copy to compete.
2. **Generic template look** — It looked like a sci-fi UI kit rather than the portfolio of someone building simulations and engineering instruments.
3. **Ornament overpowering substance** — Glowing borders pulled attention away from the actual work.

So we rebuilt around three concrete references: **astronomical ephemeris tables, the 1975 NASA Graphics Standards Manual, and Swiss International Style typography**. The site behaves like an interactive technical drawing set—leaving visual fireworks inside the projects themselves, while the portal focuses on order, pacing and calibrated readouts.

## Four Hard Constraints

| Dimension | Rule | Why |
| --- | --- | --- |
| Colour | One global accent (`#FF5A1F`) | Focus and live status keep one unmistakable anchor |
| Status | Encoded strictly by **shape** (solid dot, white dot, ring-dot, dashed ring) | Domain orbits already carry hues on hover; status never clashes |
| Type & Weight | Two families (Geist + Noto Sans SC, Geist Mono), only `400` and `500` weights | Hierarchy comes from scale and whitespace, not heavy bolding |
| Containers | Zero rounded cards; `1px` hairlines on a 12-column grid | Alignment and margins do the grouping like an engineering plate |

## v2.1 Drawing-Set Discipline

Once the typography was locked, every view became one sheet in a unified drawing set:

- **Sheet numbers & title blocks**: Every route carries a sheet number (`01/04` Works, `02/04` Method, `03/04` Resume, `04/04` Notes) in both the masthead and the bottom colophon.
- **Registration marks & grid**: A subtle `120px` registration cross grid sits underneath, with corner crop marks around technical plates that tint to the hovered domain.
- **Cartographic halos (`paint-order: stroke fill`)**: SVG labels knock out any orbit hairline passing behind text cleanly.
- **Variable tilt & calibration sequence**: The ephemeris plate adjusts continuously from `0°` orthographic to `75°` ecliptic tilt with auto-fit framing, opens with a ~1.5 s instrument calibration sequence, and honours `prefers-reduced-motion`.

## v3 Upgrade: From Empty Blueprint to Verified Portfolio

v2 established a strong visual identity, yet as a personal site it was still thin on substance. Instead of redesigning the look, v3 focuses entirely on **identity, evidence and clarity**:

- Foregrounding who built the work, current focus, and real contact channels without developer placeholders;
- Filling project dossiers with real screenshots, storyboards, silent loops, and Problem → Approach → Outcome case briefs;
- Grounding Domain 04 in shipped character, scene/motion and design-system craft;
- Making primary navigation self-explanatory (`Works · Method · Resume · Notes`) and prerendering per-route HTML with custom Open Graph plates.

## v3.1 Upgrade: Dedicated Dossiers & Material Surfaces

Building on v3, v3.1 introduces standalone `#/work/:id` project dossiers and domain-tuned `FigPlate` surfaces with look-here callouts:

- **Four material surfaces**: `instrument` (simulation telemetry frame), `blueprint` (24 px systems drafting grid), `oscilloscope` (phosphor-tinted grid) and `paper` (warm archival stock);
- **Editorial spread rhythm**: pairs key trade-offs (`pullQuote` + alternating figure spreads), system structure diagrams, ownership lists and evolution timelines;
- **Embedded schematic**: `03.1 Intelligent Spectrum Workbench` ships a vector `SpectrumSchematic` blueprint clarifying the T–F–S bus ahead of implementation.
