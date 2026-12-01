# Reap Local handoff

## Status

- **P0 complete.** The trip editor shows a chronological schedule with editable start time, transfers, and meal breaks. The generator applies the same time and group expense constraints. Copy and print/PDF include the destinations, schedule, travelers, itemized estimates and group total.
- **P1 complete.** Twelve English and Khmer experiences, saved language and currency preferences, editable approximate KHR conversion, bundled fonts and smaller local photos. Combined filters, recommendation explanations, manual editing, draft recovery and named saves remain available.
- **P2.** No optional features scheduled for this release.

## Run

- **Documentation complete.** A root README documents the project, setup, scripts, structure, and sample-data limitations.

From the repository root, run `npm ci` on a fresh checkout and `npm run dev` for development. Run `npm test`, then `npm run build` and `npm run preview` to try the production build.

## Verification

- All 11 Node tests passed. Coverage includes filters, reordering, legacy saves and drafts, corrupt storage, zero-cost stops, budget and time boundaries, multiple meals, midnight rollover, both languages, currency conversion and share text.
- The Vite production build passed. Headless Chrome exercised generation, editing, reordering, named save/reopen, draft recovery, adding and removing catalog stops, empty filters, language and rate persistence, clipboard readback, denied-clipboard fallback and PDF export.
- English and Khmer page and drawer widths fit at 320, 375, 768, 1024 and 1440 CSS pixels. Khmer also fit at 812 × 375 in landscape. Chrome confirmed the local Noto Sans Khmer font supplied the heading glyphs. Exported PDF text included the destinations, schedule, traveler count, total and rate.
- UI/UX Pro Max guided the keyboard, contrast and form review. The keyboard skip link reached the generator, Escape dismissed the editor, and the Chrome accessibility tree exposed names for all inspected controls. Six text/background pairs measured between 5.40:1 and 12.60:1. Reduced-motion behavior and the editor with enlarged root type were checked.
- The largest search considers 4,095 combinations. Across 25 local Node runs with all six interests, 24 hours and three meals, median runtime was 22.1 ms and the maximum was 48.3 ms. The seven optimized photos total 1,193,636 bytes, down from 2,009,428 bytes.
- Browser verification used Chrome emulation. Physical devices, Safari, Firefox and assistive-technology user sessions remain untested.

## 60–90 second demo

1. Open the generator. Select Nature and Food & Markets. Set seven hours, two travelers and $44 per person. Keep the $5 meal, $10 shared transport and default schedule.
2. Generate the trip. Kampong Phluk and the Old Market use six activity hours plus 30 minutes each for a meal and a transfer. The group total is $88.
3. Open the editor. Move the market first and change the starting time. Point out the updated finish time and the unverified transfer estimate.
4. Name and save the trip, then reopen it. Switch to Khmer and KHR. At 4,100 KHR per USD, the group total is 360,800 KHR.
5. Copy the itinerary or choose **Print / PDF** and the browser's **Save as PDF** destination.

## Limits and next check

Prices, activity lengths, transfer times and the exchange rate are planning estimates. Confirm routes, opening times and availability with local hosts. Browser saves are specific to the device and site origin, and concurrent tabs can overwrite a draft. For a public launch, have a Cambodian reviewer check the Khmer copy and operators review the sample estimates.
