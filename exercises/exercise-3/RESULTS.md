# Exercise 3 — Model Bake-off Results

> Fill in every section. Replace all _(placeholder)_ text with your own
> observations. `npm run check:exercise -- 3` (from the repository root) checks
> the answer fields; this quoted instruction's example placeholder can stay.
> You must run and compare the models yourself; the check cannot observe that.

**The task:** generate a Playwright login test + page object for the sample
app, three times, using three different model tiers via the **model picker**.
---

## Run 1 — Auto

- **Model shown in picker:** GPT-6.1 Terra (used Copilot Fusion)
- **Time to a working test:** 25s for `login.spec.ts`, plus 46s for `LoginPage.ts`
- **Correctness / rework needed:** Tests generated first; the page object needed a separate prompt, as I hadn't asked for it.
- **Notes:** Potential edge cases missing, and no manual checks in the UI.

## Run 2 — Fast / lightweight model

- **Model used:** Claude Haiku 5.5
- **Time to a working test:** 19 seconds
- **Correctness / rework needed:** None
- **Notes:** Output nearly identical to earlier runs — likely reused from the shared context rather than independently generated.

## Run 3 — Reasoning model

- **Model used:** Claude Opus 5.5
- **Time to a working test:** 27 seconds
- **Correctness / rework needed:** None
- **Notes:** Added assertions that the opposite message stays hidden. The invalid test uses a valid username with a wrong password, so it fails because of the password alone.


---

## Verdict

**Which tier would you reach for day-to-day, and why?**

A fast model or Auto. For routine page objects and simple tests, every tier
produced working code with no rework, and the fast model was quickest.

**When is it worth stepping up to a reasoning model?**

For test strategy and edge cases, like the reasoning model's hidden-message
checks and wrong-password test, and for debugging flaky or complex failures.
It was overkill for this simple page.
