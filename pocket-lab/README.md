# ENCOM Pocket Lab — working prototype, version 0.1

**Working prototype — not for sale yet.** Branded enclosure pending. This repository contains the working browser-based UI prototype; hardware performance and firmware are not established by the public demo.

Extract the ZIP and double-click index.html. It is self-contained and runs offline in a modern browser. No dependencies, account, installation, or networking. The 320x480 screen is a browser representation, not ESP32 firmware.
## Candidate components (not ordered)
- Waveshare ESP32-S3-Touch-LCD-3.5, SKU 30733, board revision V2, ESP32-S3R8 with 16 MB flash / 8 MB PSRAM, 320x480 capacitive IPS display and microSD slot.
- 16 GB reputable microSD, target FAT32, capacity and filesystem to be verified.
- USB-C data/power cable, 5 V external certified USB power source. Validate current needs on an owned physical sample. No internal battery at P0.
- Protective enclosure sized for exact board and accessible controls; custom enclosure fit must be checked. No water-resistance claim.
Sources: https://docs.waveshare.com/ESP32-S3-Touch-LCD-3.5 ; https://docs.waveshare.com/ESP32-S3-Touch-LCD-3.5/FAQ ; https://docs.waveshare.com/ESP32-S3-Touch-LCD-3.5/ESP-IDF ; https://docs.waveshare.com/ESP32-S3-Touch-LCD-3.5/Firmware-Flashing
## Scope
Original learning guide; fictional own-network diagnostics (documentation-only RFC 5737 addresses); deterministic synthetic charts; device information; recovery explainer. No actual device access, RF activity, scans, capture, third-party identification, surveillance, interference or flashing.
## Proposed hardware checks — ALL UNRUN
- Confirm delivered SKU/PCB revision, display and touch calibration and fit.
- Confirm USB power/current needs and native data connection safely; verify thermal behavior.
- Check 20 cold boots, 20 menu traversals, 9-point touch edges, missing/corrupt microSD fallback, display legibility.
- Verify radio-off default; owned-device fixture only if permitted; no third-party network testing.
- Verify firmware image matching and integrity, controlled backup and factory recovery on owner-approved sample.
- Record actual binary, internal RAM and PSRAM use; one-hour stability run; no claims until measured.
## Browser test
See TEST.md for actual checks and limitations. All physical tests are unrun.
