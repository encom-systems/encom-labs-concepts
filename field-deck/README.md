# ENCOM Field Deck / Field Library — working prototype 001, v0.1

**Working prototype — not for sale yet.** Branded enclosure pending. This repository contains the hardware-independent, 5-inch target handheld-interface **software prototype** for Project ENCOM. This public, source-available original demonstration furthers ENCOM's creative and educational work. It is an ordinary, self-contained HTML file that can be evaluated on an existing browser without building or connecting hardware.

## Try it

1. Extract this ZIP.
2. Open `index.html` in a modern browser with JavaScript enabled; no server, installation, login or internet access needed.
3. Search **moon**, **frequency wavelength**, **contours**, or **clouds**; select a category or click a record.
4. Search **station inventory** and open the result to see the deliberately archived fixture warning.
5. Search **xyz-not-in-library** for the no-result state. **CLEAR** restores all entries.

The dataset comprises nine original educational sample notes. They are not a validated reference database, direct observations, external source citations or live information. Source/date labels identify the demo's authorship and compilation date; the 2024 archive is a deliberately simulated date. Notes with a snapshot age exceeding 365 days or the explicit archive flag are labeled stale. The app does not retrieve updates.

## Scope and hardware limitations

- Illustrative ENCOM graphite/orange/teal enclosure with responsive screen. **5-inch** describes a target product concept, not an actual measured browser display, CAD drawing, printable enclosure, or verified hardware fit.
- This browser prototype does not operate or demonstrate a physical receiver/transmitter, GNSS, sensors, environmental measurement, local AI model, battery management, electrical schematic, or live data capture. The status indicator always says *simulated offline*; it does not infer device connectivity.
- No network calls, APIs, third-party runtime libraries, tracking, data upload, login, credentials or installation. All records are embedded in one HTML file; the page's content-security policy blocks external resources and connections. No background processes or persistent browser storage.
- For physical hardware validation, the owner would select a suitable SBC/display and verify the display resolution, input controls, OS/browser availability, enclosure fit, power/thermal behavior and safe electrical design. A real hardware build, RF functions, validated dataset or sensor integration is a separately scoped task, not represented as completed.
- Do not use the notes for emergency navigation, plant/food safety, medical, survival or operational decisions. This concept supplies educational samples, no plant edibility or medical advice.

## Community feedback — 2026-12-31

An Instagram viewer suggested:

> I would add a field TCCC and a K9 TCCC

**You asked. We listened.** In response, ENCOM Labs added human TCCC and working-dog K9 TCCC reference categories to the Field Library roadmap, alongside selected non-combat Ranger Handbook material and reviewed outdoor survival and field-safety guides. A 14-second narrated community-response Reel featuring Mote was prepared to communicate the update. These are planned references, not installed or validated prototype features.

## Planned offline reference packs

These are roadmap items, not content included in the nine-note demonstration or validated capabilities of the product.

- **Ranger Handbook — non-combat reference selection:** evaluate source editions for land navigation, map reading, general fieldcraft, outdoor preparedness and field safety. Curate only suitable non-weapon instructional material; verify reuse rights, source edition and review date before inclusion.
- **Human TCCC and working-dog K9 TCCC:** evaluate authoritative Joint Trauma System references for a future offline reference category. Obtain appropriate clinical and veterinary review before inclusion; identify intended audience, publication/revision dates and limitations. Not a substitute for training or professional care.
- **Outdoor survival guides:** evaluate authoritative non-combat sources on outdoor preparedness, shelter, water safety, and environmental hazards; review source rights and currency before inclusion.
- **Field hazard awareness:** include reviewed references for recognizing hazards, avoiding dangerous materials and requesting qualified assistance; no weapon construction or improvised-munitions instructions.

All future reference packs should be searchable offline, individually attributed and versioned, with stale-content warnings and no implication that the current demo includes or validates those resources.

## Files

- `index.html` — one complete HTML/CSS/JS application.
- `test_field_library.js` — dependency-free Node tests for embedded script and mock DOM interactions.
- `QA.md` — executed results and real-browser limitation.
- `LICENSE.txt` — community concept source license for original source code and sample content.

## Verify

Run `node test_field_library.js` optionally, if Node is already installed. No dependency installation required.

**Executed:** 13/13 checks passed, including script initialization, search, category filtering, source/date display, archived and age-triggered staleness, no results, reset, literal hostile input, dataset metadata and network-related static checks. Real-browser rendering, keyboard/touch and physical 5-inch display were not verified because the installed Chromium launcher pointed at a missing executable. No actual UI screenshot was captured. Before using the concept on a real device, open and test the HTML directly on the intended desktop/mobile browser and target display; verify scrolling, keyboard/touch, stale/no-result behavior, accessibility, and completely offline operation.

Source code, illustration-style CSS enclosure and editorial fixtures are original for this demo. No external art, licensed binaries, third-party datasets, protected music or customer records included. Personal, noncommercial community experimentation is permitted under LICENSE.txt; branding and commercial rights are reserved.
