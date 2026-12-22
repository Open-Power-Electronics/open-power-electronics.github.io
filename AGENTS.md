# OpenPE landing

Static promo site for OpenPE. Every product claim must be traceable to the OpenPE docs. Do not add claims.

## Stack

Vite 8, React 19, TypeScript 6, Tailwind CSS 4 (`@tailwindcss/vite`), lucide-react, oxlint. `cn()` is clsx + tailwind-merge. Fonts are self-hosted: Inter Variable (optical size axis) for text, JetBrains Mono Variable for technical labels. English is the default. Chinese is an explicit toggle stored in `localStorage` as `openpe-lang`. Never read `navigator.language`. All copy lives in `src/i18n/content.ts`; both languages share one typed shape. Author credits and circuit-map positions live in `src/content/team.ts`.

## Commands

```bash
source ~/.nvm/nvm.sh && nvm use 24
npm ci
npm run dev
npm run lint
npm run build
npm run preview -- --port 4173
scripts/cut-clips.sh /absolute/path/to/OpenPE-Workflow-Demo.mp4
```

`npm run build` typechecks, builds the client, builds the server bundle, and prerenders `dist/index.html`.

## Design

The hero and Team share an opaque warm stone-gray background (`#f1efeb`). The footer uses black with light text and signal green accents. The remaining sections use white. Signal E greens and a low-contrast PCB pattern with distinct power routes, signal traces and pads run throughout the site. The hero fits its two-line title, download link and 16:9 film into one viewport on standard displays. The footer ends with a monochrome row of open-source project logos. Show only the project name on hover, focus or tap. Every chapter title has a lede that says what the section shows. On very short viewports it stacks naturally. CHAPTERS in src/content/site.ts owns section order, title numbering and navigation anchors. A monospaced number and short rule sit above each chapter title. Use the tokens in src/index.css.

- Ink `#1F2622`, body `#505854`, muted `#7D8781`, hairline `#E3E8E4` and paper `#FAFCF9`.
- Signal green `#77CE51` supplies the product accent and the plugin demo action fill. Use outline green `#47933C` for the homepage title emphasis, Download fill, Open source icon, and focus on light surfaces. The plugin demo action uses outline green on hover. Use `#2E742A` for small green text and `#101B13` for text on green actions. Tints are `#EFF9EA` and `#F4FBF1`.
- The GitHub navigation link displays the sum of stars across the organization's public repositories. The download action links to the latest desktop release and shows its version in the button.
- Use `.window` for unframed captures that need a defined edge (radius 20px, hairline border, layered shadow).
- Motion follows native scroll. The workflow follows normal page flow. Its chapter buttons switch the demonstration and caption in place. The Team map uses transparent PCB geometry with school marks and full names connected to their projected locations, with film-style author credits. Respect prefers-reduced-motion for animation and clip autoplay.
- Copy the Signal E SVG and generated brand assets from OpenPE when the palette changes. Preserve the mark's geometry and charcoal body.

## Copy red lines

Do not claim general KiCad or model import, complete ERC/DRC, autorouting, production or manufacturing qualification, EMC compliance or emission prediction, junction temperature, or that Gerber means production ready. Thermal copy says PCB temperature. EMC is geometry review, not compliance. Marks are screenshots sent with the next message; they do not edit the design. DeepSeek Harness and Pi propose changes; the user applies them. The film chapter label matches the `Assembly` editor.

## Media and review

The Workflow presents Schematic, Layout and Assembly clips. Layout follows placement and comments in one continuous example. The clips provide their own product card with space around it, and the player crossfades them without zooming. The crop rectangles live in `scripts/cut-clips.sh`, and `src/content/site.ts` records the output sizes. Regenerate with `scripts/cut-clips.sh <master>`. Keep the published fast-start film, clips and analysis stills derived from the same source. The source master stays outside this repository.

`public/media/workspace.webp` is a lossless 2x capture of the OpenPE workbench renderer in Light mode with EMC Flyback open in Layout and T1 selected. Capture the current renderer with a clean Agent session and the default bundled plugin catalog loaded so the Layout plugin tools are visible. Record the image size in `WORKSPACE_SHOT` and align the callout anchors in `src/components/Workspace.tsx` to the captured controls. Visual changes need owner review.
