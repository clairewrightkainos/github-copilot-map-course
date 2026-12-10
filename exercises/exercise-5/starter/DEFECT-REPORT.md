# Kainos Shop accessibility defects

**Title:** Product listing page has keyboard, contrast, labeling, and landmark defects

**Severity:** Critical/Serious

## Steps to reproduce

1. Open `starter/app/index.html` in Chromium.
2. Navigate through the page using only the keyboard.
3. Run the Exercise 5 axe-core accessibility tests.

## Expected behaviour

- Text and controls meet WCAG AA contrast requirements.
- Images and form controls expose meaningful accessible names.
- The page provides a skip link, semantic landmarks, and a top-level heading.
- Add to cart controls are keyboard operable by Tab and Enter.

## Actual behaviour

The baseline page used low-contrast text, missing image alternative text, unlabeled form controls and checkboxes, an icon-only submit control, no document language, no skip link or semantic landmarks, and Add to cart controls implemented as clickable div elements.

## Fix applied

- Added a document language, skip link, header, main heading, named sections, and footer landmark.
- Added meaningful image alternative text and associated labels for every form control.
- Replaced clickable divs with native buttons and added visible focus styles.
- Replaced low-contrast colors with WCAG AA-compatible combinations.
