# Mark & Measure Identity Manual
**An original fictional identity manual and a working graphic clear-space proof.**

![Three original geometric mark proof plates](site/assets/cover.svg)

A mark needs room around it. Mark & Measure is an imagined design manual presenting three independently drawn geometric signature variants and a functioning local usage proof. Adjust the actual mark width and center in a fixed frame; measure the signed gaps to a safe area and compare the minimum available gap with a requested clearance. The graphic and numeric receipt agree. This is an invented visual exercise, not a real identity, trademark, legal clearance or printing specification.

## Contents
- [Original visual system](#original-visual-system)
- [Run and edit](#run-and-edit)
- [Usage geometry](#usage-geometry)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Verification and deployment](#verification-and-deployment)
- [Provenance](#provenance)

## Original visual system
| Fictional variant | Normalized extent | Ratio |
| --- | ---: | --- |
| Horizontal register | 300×100 | 3:1 |
| Compact register | 300×225 | 4:3 |
| Square monogram | 300×300 | 1:1 |

![Original compact register on mint proof stock](site/assets/compact.svg)

The marks use a shared angular clipped vocabulary, with three distinct independently authored constructions. Pale mint, cream proof stock and charcoal ink establish a restrained editorial manual. The static system page explains the original palette and system typography. Home, mark system, three individual mark notes, system, usage proof, about, privacy and 404 are independently readable static pages. No external font, logo, art or real brand appears.

## Run and edit
Python 3 produces deterministic static HTML/CSS/JS and authored SVGs; Node.js runs independent model and actual-app synthetic DOM tests. No dependency install or bundler.
```sh
python3 tools/build.py
python3 tools/verify.py
node tools/model-check.mjs
node tools/interaction-check.mjs
python3 tools/preview-check.py
```
For genuine browser verification where Chrome already exists, set BROWSER to the executable and run `node tools/browser-check.mjs site`. Generated site expects HTTP and the project prefix, not file://. The loopback test checks each generated file and versioned URLs byte-for-byte.
Read [Editor](docs/EDITOR.md), [Design](docs/DESIGN.md), [Interaction](docs/INTERACTION.md), [Accessibility](docs/ACCESSIBILITY.md), [Testing](docs/TESTING.md), [SEO](docs/SEO.md) and [Deployment](docs/DEPLOYMENT.md).

## Usage geometry
```mermaid
flowchart LR
    Variant[Original ratio] --> Extent[Actual width and height]
    Width[Width control] --> Extent
    Center[Center X/Y] --> Bounds[Exact mark bounds]
    Extent --> Bounds
    Bounds --> Gaps[Signed left/right/top/bottom to safe region]
    Clearance[Requested clearance] --> Envelope[Expanded bounds]
    Bounds --> Envelope
    Gaps --> Available[Minimum signed gap]
    Clearance --> Result[Available ≥ required]
    Available --> Result
    Result --> Receipt[Text receipt and envelope style]
```
Frame 800×600 with fixed safe inset40, safe rectangle [40,760] × [40,560]. Width is 80–680 units (step20), center X 0–800 and Y 0–600 (step5), required clearance 0–100 (step5). Height is width times the normalized ratio. Bounds are centered on X/Y; each signed gap is measured to the corresponding safe edge. Available clearance is the minimum gap; negative means crossing. Pass when available ≥ required, including exact equality. Envelope expands mark bounds by requested margin; it may extend outside the safe region or visible frame, while signed receipts remain honest.
Default wide width300 at (400,300) yields height100, each gap210, available210 and required40 → PASS. Square width520 at same center gives top/bottom0 and available0, required40 → FAIL; required0 → PASS. Move square center X100 yields left gap−200 → FAIL even at required0. Compact width300 at center yields height225 and minimum147.5.
No physical measurements, actual printing recommendations, trademark status or legal clearance. This is a fictional SVG-unit rule only.

## Accessibility and privacy
Native labeled selects/sliders, outputs and Reset with visible focus; X/Y use Arrow/Home/End and remain keyboard operable without dragging a graphic. Text receipts expose every signed edge gap, width/height, available/required and PASS/FAIL. The visible proof outlines the fixed safe region, actual mark bounds and clearance envelope; textual summary distinguishes overlap from insufficient margin. No color-only dependency. Mobile menu Escape returns focus and cosmetic hover respects reduced motion. No accounts, user records, real brand assets, storage, analytics, downloads, external API, forms or commerce.

## Verification and deployment
Local static checks: 10 pages, 9 canonicals, 131 local references, 5 original SVGs, exact reproducible builds. Independent rational-coordinate oracle covers 2,482,263 grid cases plus 104,811 fine-boundary tests. Actual app synthetic DOM verifies visible receipt, mark transform, envelope, three variants, exact equality, insufficient margin, crossing and reset. Actual loopback matches 21 generated files plus three versioned resource URLs byte-identically. Genuine existing-Chrome fixture covers each route at three widths and both motion modes, tests actual SVG getBBox for all three normalized marks, native keyboard width/clearance, actual signed receipt and envelope, equality/crossing and pointer/touch reset, actual versioned assets. Local Chrome was unavailable, but actual hosted Chrome and deployment passed at exact main `8cbf2a9694c7a2d92a3e64f8fca98570687be413`: [Verify](https://github.com/brajesh31-dev/mark-and-measure-identity-manual/actions/runs/52384966230), [Pages](https://github.com/brajesh31-dev/mark-and-measure-identity-manual/actions/runs/52384966077), [CodeQL](https://github.com/brajesh31-dev/mark-and-measure-identity-manual/actions/runs/52384966234). An independent [live usage proof](https://brajesh31-dev.github.io/mark-and-measure-identity-manual/bench/) observation confirmed horizontal 300×100, minimum210 PASS; compact 300×225, minimum147.5 PASS; keyboard width End 680×510, minimum5 FAIL; horizontal center Home0, minimum−380 FAIL crossing; and original reset. Independent broad public HTTP byte comparisons and actual custom404 remained deferred. See [Testing](docs/TESTING.md) for scope and exact evidence. No release/registry/license claim.

## Provenance
[NOTICE.md](NOTICE.md) documents original work and sole broad reference, [Unified official Framer marketplace listing](https://www.framer.com/marketplace/templates/unified/), for navigable digital brand-guideline concept only. No template, code, text, layout or assets acquired/copied. Independent static HTML/CSS/JavaScript, not a native Framer project. No real trademark/client or license grant.
