# Portfolio QA report

Test date: 18 December 2026. Tested locally using Chromium headless via Playwright, plus static HTML and JavaScript checks. The project was also visually inspected using screenshots of all four pages in light and dark themes.

## Results

| Check | Outcome |
| --- | --- |
| Semantic HTML (header, nav, main, footer), one h1 per page, unique IDs, local resource paths and form labels | PASS |
| JavaScript syntax using Node.js | PASS |
| Responsive viewport checks: 360, 390, 768, 1024 and 1440 CSS pixels across the four pages | PASS (20 page/width checks) |
| No document-level horizontal overflow on tested widths, all page images load | PASS |
| Mobile navigation open/close, aria-expanded and Escape | PASS |
| Navigation active states; About link navigation | PASS |
| Light/dark toggle and persistence across HTTP page navigation | PASS |
| Dark rendering on all four desktop pages and 390px mobile pages | PASS |
| Three items in both project grids; mobile/ compiler/all category filters | PASS |
| Detail dialogs for all projects; close controls, Escape, mobile overflow and focus return | PASS |
| Missing CV explanation dialog | PASS |
| Form required fields and invalid email feedback | PASS |
| Interest checkboxes, radio selection, conditional phone validation and department dropdown | PASS |
| Valid message produces an encoded mailto draft, explicitly reports nothing was sent | PASS |
| Form reset clears state; Alert button opens the browser alert | PASS |
| Local-file execution of all four pages, with CSS, fonts, icons and images bundled | PASS |
| Console JavaScript errors and local HTTP errors during final automated run | NONE OBSERVED |
| GitHub project repositories and representative code/README files accessed | PASS |
| Documented LUBeacon demo link reached; Flutter app shell loaded | PASS (not an end-to-end app test) |

## Defects found and fixed

1. Mobile menu opening was immediately undone by an outside-click listener when the button icon changed. Fixed by using the event's composed path; the final menu test passed.
2. Home page overflow at a 1024px laptop viewport due to a wide Bootstrap row gutter. Corrected container/column padding; the final overflow check passed.
3. Mobile hero text had inadequate horizontal padding. Preserved Bootstrap column gutters; re-rendered and visually inspected.

## Important limitations

- A real CV and personal LinkedIn URL are not available yet. These are omitted or explicitly represented as a placeholder. The user-supplied portrait was integrated in the later image update. Actual missing CV behavior was tested, not a nonexistent PDF download.
- The contact form is frontend-only. The draft link was checked; no email was sent.
- The academic table displays verified progress/status, not fabricated results or achievements.
- Repository source review covered representative files; the unrelated projects were not compiled or tested in full.
- Tested in Chromium, not every browser or physical device. No public deployment or external account modification was performed.
- The target is assignment compliance, but the instructor decides the grade.

## Portrait integration validation (18 December 2026)

- Optimized portrait: `assets/images/profile.jpg`, progressive JPEG, 960 × 1200 px, 185,540 bytes. The supplied identity reference was professionally enhanced with an AI-assisted studio-background edit. Review the likeness before public use.
- Home (`index.html`) and About (`about.html`): image loads successfully with and without JavaScript, and the alt text is exactly "Portrait of Nazmul Islam".
- All 20 Chromium combinations passed: both portrait pages at 360, 390, 768, 1024 and 1440 px in light and dark mode. The full portrait aspect ratio was retained without stretching or clipping; no horizontal overflow was observed.
- Desktop hover effect, JavaScript-disabled fallback and 12 additional responsive all-page load checks passed. No JavaScript or console errors were observed during the checks.
- Desktop and mobile screenshots were inspected for both portrait pages.

## Compact hero refinement (18 December 2026)

- Home-only layout: 60% text / 40% portrait columns at desktop widths; retained the existing tablet and mobile grid. Centered the same 4:5 photograph, reduced the frame and caption padding, refined corner radius and softened existing shadows. The existing hover lift, transition, border and theme behavior remain.
- Before → after measured outer card widths: 390 → 336 px at 1440 px (13.8% reduction); 378.7 → 317.4 px at 1024 px (16.2%); 286 → 244 px at 768 px (14.7%); 350 → 273 px at 390 px (22.0%). Mobile sizing is 240–280 px. The slightly smaller-than-suggested desktop maximum balances the requested reduction with the existing layout.
- Passed 26 Home hero checks in Chromium (13 viewport widths between 320 and 1920 px, light and dark themes). Confirmed centered alignment, vertical alignment on two-column screens, full 4:5 aspect ratio, no distortion, valid image loading and alt text, and no horizontal page overflow.
- Visually inspected before/after Home renders at desktop, tablet and mobile widths (including dark desktop/mobile). Regression checks passed: 20 Home/About portrait combinations, existing hover behavior, no-JavaScript image fallback, 12 all-page responsive loads, theme switching/persistence, mobile navigation, CV notice and both main hero navigation buttons. No JavaScript or console errors observed in the responsive runs.
- Profile JPEG, About page, scripts, theme CSS and all other website content are byte-for-byte unchanged. Only the Home portrait column class and targeted sizing/styling rules changed.
