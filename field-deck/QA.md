# Field Library v0.1 — QA

Build date: 2026-12-31 UTC. Executed local Node test of the actual embedded script with an in-memory DOM test double.

~~~
$ node test_field_library.js
PASS Initial direct script execution loads all 9 entries and count
PASS Case-insensitive and trimmed search
PASS Opening entry populates title, body, source and date
PASS Clear resets query, filters, details, and focuses the search
PASS Category filter limits results
PASS Combined category and multi-word query
PASS No-result state is explicit and doesn't invent an answer
PASS Archived sample shows old snapshot and stale warning
PASS Old demo snapshots become stale after 365 days
PASS Injected markup is searched as literal text, not inserted
PASS Every record has original source, explicit date, category and body
PASS Static network restrictions and no external links/resources
PASS Offline conceptual claims explicit
13 checks passed; DOM test double only, no real browser rendering.
~~~

Static checks verify self-contained markup, no external resource URLs or fetch/WebSocket/XMLHttpRequest/EventSource calls, and a deny-by-default CSP with connect-src none. This is not a network-traffic capture or full security audit.

Real browser attempt: BLOCKED — Python Playwright Chromium launch failed because /usr/bin/chromium pointed to missing /usr/lib/chromium/chromium. No additional installation attempted. No screenshot, visual/mobility verification, actual browser CSP enforcement or physical display tests claimed.

These checks were completed before publication; no attached device, hardware build, or paid credit usage.
