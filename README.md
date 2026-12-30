# OpenPE

Landing page for the OpenPE desktop studio.

Apache-2.0. English by default, with a Chinese toggle.

Commands and copy limits are in AGENTS.md. Inter and JetBrains Mono are licensed under the SIL Open Font License.

## Power-Pelican

The pelican icon in the top navigation links to the standalone English benchmark at `/power-pelican/`. Its name appears on hover or keyboard focus. The reviewed static snapshot, including the SVG mark, lives in `public/power-pelican/`. The usual site build copies it into `dist/`. The page uses the OpenPE mark from `/brand/` and needs no API key or running evaluation server.

Refresh the snapshot from a local Power-Pelican checkout with `python export_site.py --site ../open-power-electronics.github.io`. Append `--check` to verify the generated files without writing. Review the images, prompt and scores before publishing. Run `npm run build` and `npm run preview` here to check the homepage link, leaderboard, gallery and scoring page.

## Demo media

The [OpenPE README](https://github.com/Open-Power-Electronics/OpenPE/blob/main/assets/README.md) and this site share the EMC Flyback workspace screenshot and Assembly view. In `public/media/`, `workspace.webp` shows T1 selected in Layout with the Agent sidebar open. The sidebar button sits before Back in the title bar, as shown in the film’s workspace tour. The social preview `public/og.png` uses the README render. The first frame shows the same assembly on white without a logo, axes or scale. The OpenPE mark and name fade in with the website headline during playback.

OpenPE adapted [Chengmin Li’s EMC Flyback demo](https://github.com/ChengminLi/AI-PCB-layout/tree/e1b9a64ac9ac306647fa30094932fb792d17e373/examples/emc-flyback-demo) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [conversion notes](https://github.com/Open-Power-Electronics/OpenPE/blob/main/docs/examples/emc-flyback.md#conversion-and-verification) describe the board and enclosure changes.

The 100-second workflow film returns to the full workspace after the Git comparison and holds that view until the Schematic chapter starts at 26.5 seconds. The plugin catalog runs from 81 to 86 seconds, followed by Layout Thermal and Layout Parasitics. The closing shot runs from 94 to 100 seconds. Run `scripts/cut-clips.sh <master>` with `promotion/v0.3.0/video/original-cut/out/OpenPE.mp4` from the OpenPE workspace to generate the 2560×1440 fast-start H.264 video, chapter clips and stills. The script extracts `openpe-workflow-demo.jpg` from the first frame of the web video so the poster matches playback.

The film and the scroll-driven diagram introduce Human, GUI, Context Management, Agent, Uniform API, Core and Plugins in that order. The Agent’s connection runs around the left side of Context Management. The website shows the full diagram immediately when reduced motion is enabled. In the Schematic, Layout and Assembly chapters, each workbench overview and its enlargement come from the same OpenPE renderer capture. The Layout poster shows the two annotations and their attachments at 58.2 seconds.

In the Git demo, selecting “Complete output filter” compares it with “Draft output filter” in the current history dialog. The two example revisions are in memory. Schematic compares the last 2 ms of two recorded SPICE transients. In Layout, Tab accepts the placement preview for five components. Add queues each annotation in the composer. The following comparison shows four edits to an in-memory copy of EMC Flyback. No message is sent. The Assembly sequence uses the 33 solids in `emc-flyback.FCStd` alongside `emc-flyback.kicad_pro`.

The film’s architecture diagram and Plugins page use the [OpenPE plugin catalog](https://github.com/Open-Power-Electronics/OpenPE/blob/main/plugins/catalog.mjs). Both show all seven built-in plugins, including SPICE and Pulsim. The thermal card shows PCB temperature. The Layout Parasitics card shows the DRV route from U1 pad 6 through a via to RG pad 1 and its copper-layer cross-section.

The soundtrack is “Tech House vibes” by Alejandro Magaña (A. M.), Mixkit #130. [Mixkit Stock Music Free License](https://mixkit.co/license/modal/musicFree/)

## Team artwork

Natural Earth land data guided the geographic distribution of circuit traces. The university nodes use latitude and longitude projected into the map. The SVG has a transparent background and records the source data in its metadata. The credits follow the OpenPE film order.

University identifiers use the supplied Berkeley seal, the UCLA campus wordmark, the MIT block mark, the Glasgow coat of arms isolated from the university's unboxed logo, the TU/e header mark and the Westlake University visual identity mark. The Team map renders them in the OpenPE green palette, with tonal detail for the two crests. [UCLA campus logo](https://www.ucla.edu/img/logo-ucla.svg) [MIT block mark](https://brand.mit.edu/logos-marks/mit-logo) [University of Glasgow artwork package](https://www.gla.ac.uk/myglasgow/staff/brandtoolkit/logo/downloads/) [TU/e header mark](https://www.tue.nl/typo3conf/ext/tue_menu/Resources/Public/Sprite/sprite.35ce45cd45.svg) [Westlake University visual identity package](https://en.westlake.edu.cn/about/VIS/).
