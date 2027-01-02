# ENCOM Pocket Lab — working prototype, version 0.1

**Working prototype — not for sale yet.** **The hardware is built. The enclosure is the only part still to come, and it is in design and production.** This repository contains the working browser-based UI prototype. It does not include firmware or physical test results, so the public demo does not establish hardware performance.

Extract the ZIP and double-click index.html. It is self-contained and runs offline in a modern browser. No dependencies, account, installation, or networking. The 320x480 screen is a browser representation, not ESP32 firmware.

## Hardware platform and development targets

Pocket Lab is designed as a customizable personal security and privacy device for compatible community software. The ESP32-S3 platform integrates 2.4 GHz Wi-Fi and Bluetooth Low Energy (BLE); these are chip capabilities, not a claim that any particular third-party application has been tested or that the device identifies specific people, vehicles or radio systems. See [Espressif's ESP32-S3 product overview](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/product-overview.html).

**Product development targets:** 16 MB flash, 8 MB PSRAM, a 3.5-inch 320 × 480 capacitive touchscreen, microSD expansion, USB-C data/power, and an integrated rechargeable battery. These targets are shown in product materials; the selected board's manufacturer specifications are not evidence of ENCOM hardware integration or validation.

## Components
This is the published component list. The exact board revision and parts in the built unit are not recorded here yet.
- Waveshare ESP32-S3-Touch-LCD-3.5, SKU 30733, board revision V2, ESP32-S3R8 with 16 MB flash / 8 MB PSRAM, 320x480 capacitive IPS display and microSD slot.
- 16 GB reputable microSD, target FAT32, capacity and filesystem to be verified.
- USB-C data/power cable, 5 V external certified USB power source. Validate current needs on an owned physical sample. P0 bench evaluation uses external USB power. An integrated rechargeable battery and USB-C charging are development targets for the portable enclosure; battery capacity, charging design, protection, runtime and physical integration are not yet validated.
- Protective enclosure sized for exact board and accessible controls; the custom enclosure is in design and production, and its fit must be checked. No water-resistance claim.
Sources: https://docs.waveshare.com/ESP32-S3-Touch-LCD-3.5 ; https://docs.waveshare.com/ESP32-S3-Touch-LCD-3.5/FAQ ; https://docs.waveshare.com/ESP32-S3-Touch-LCD-3.5/ESP-IDF ; https://docs.waveshare.com/ESP32-S3-Touch-LCD-3.5/Firmware-Flashing
 
## Community software and screen artwork

The intended platform supports user-selected compatible community software rather than locking users into ENCOM firmware. Compatibility, firmware integrity and the applicable license for each third-party project must be checked before installation, redistribution or preloading. The term open source applies only where the project's license has been verified; the ENCOM browser demo has its own separate license.

Third-party UI screens, mascots and artwork are illustrative examples, not ENCOM-owned assets or evidence of verified functionality. Code licenses do not necessarily cover artwork or commercial advertising use. Obtain the relevant permission or verify license coverage, and provide required attribution before using third-party artwork in commercial materials; credit alone does not substitute for permission.

## Scope
Original learning guide; fictional own-network diagnostics (documentation-only RFC 5737 addresses); deterministic synthetic charts; device information; recovery explainer. No actual device access, RF activity, scans, capture, third-party identification, surveillance, interference or flashing.
## Hardware checks: no results recorded here yet
This list is the test plan. A check counts as passed only when its result and date are added here.
- Confirm delivered SKU/PCB revision, display and touch calibration and fit.
- Confirm USB power/current needs and native data connection safely; verify thermal behavior.
- For the rechargeable design target, review the selected battery and charging/protection system, enclosure fit, thermal safety and measured runtime before making any performance claim.
- Check 20 cold boots, 20 menu traversals, 9-point touch edges, missing/corrupt microSD fallback, display legibility.
- Verify radio-off default; owned-device fixture only if permitted; no third-party network testing.
- Verify firmware image matching and integrity, controlled backup and factory recovery on owner-approved sample.
- Record actual binary, internal RAM and PSRAM use; one-hour stability run; no claims until measured.
## Browser test
See TEST.md for actual checks and limitations. It covers the browser demo only; no physical test results are recorded in this repository yet.
