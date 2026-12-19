# portfolio-wordpress-form-fix

Portfolio sample: three before/after cases of fixing a Contact Form 7 form on a fictional WordPress company site. The repository holds only the child theme, the form text, a WP-CLI setup script, and docs.

Detailed human docs live in `README.md` (ja) and `README.en.md` (en). This file is the domain glossary and implementation traps for agents. Read it plus `docs/agents/` before non-trivial work.

---

## Domain Language

**Case (事例)**:
One symptom → cause → fix → result write-up. Case 1 mobile overflow, case 2 auto-reply not delivered, case 3 fields + confirmation screen + spam protection.

**Staging (検証用の環境)**:
A local or hosting-provided copy of the site. All fixes are made and verified here; production is changed only by following the delivered procedure.

**Mail / Mail (2)**:
Contact Form 7's message to the shop and its auto-reply to the customer.

## System Architecture & Constraints

See [docs/agents/stack.md](docs/agents/stack.md).

## Implementation traps

- Never edit the parent theme; everything goes in `sample-koumuten-child`.
- Mail sender must be on the site's own domain; the customer's address goes in `Reply-To`.
- `confirm.js` must render values with `textContent` only. Keep the pure functions (`formatValue`, `buildConfirmRows`, `findMissingRequired`) DOM-free so Node can test them.
- Without JavaScript the normal submit button must still work (`.has-confirm` is added by the script).
- Load the confirmation script only on pages containing the form shortcode.
- No WordPress core, plugins, or database in git. No real names; use `@example.com` / `@example.jp`.
