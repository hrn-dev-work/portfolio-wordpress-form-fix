# Delivery template (change list and procedure)

A template for the document handed over with a fix. The example below summarizes the three cases in this repository.

## Change list

| # | Where | Before | After | Reason |
|---|---|---|---|---|
| 1 | Child theme `style.css` | Form table width fixed at `640px` | Width `100%`; on phones (600px or less), labels and inputs stack vertically | The form overflowed to the right on phones |
| 2 | Contact Form 7 "Mail" tab (Mail) | Sender was `[your-name] <[your-email]>` (the customer's address) | Sender `wordpress@(site domain)`, `Reply-To: [your-email]` | Using someone else's address as the sender gets mail flagged as spam or rejected |
| 3 | Contact Form 7 "Mail" tab (Mail (2)) | Auto-reply disabled | Auto-reply enabled, sender on the site domain | Auto-replies were not arriving |
| 4 | Contact Form 7 "Form" tab | 4 fields, no confirmation screen | Added phone, preferred contact date, privacy consent, and a confirmation screen | Client request |
| 5 | Child theme `functions.php`, `assets/confirm.js` | None | Confirmation script, loaded only on pages with the form | For the confirmation screen |
| 6 | Contact Form 7 "Integration" | No spam protection | Cloudflare Turnstile set up (keys issued in the client's Cloudflare account) | Enabling auto-replies makes the form easier to abuse for spam |

## Procedure to apply

1. Back up the live site (item 2 of the [pre-work checklist](checklist.md))
2. Upload the child theme folder `sample-koumuten-child` to `wp-content/themes/` (if it exists, keep the old folder under another name before overwriting)
3. Activate the child theme under "Appearance" → "Themes" (skip if already active)
4. Under "Contact" → the form → "Form" tab, paste the contents of `contact-form-7/form.txt`
5. Set the "Mail" tab as in items 2 and 3 of the change list
6. Under "Contact" → "Integration" → Cloudflare Turnstile, enter the site key and secret key
7. Check the display on phone and PC, submit once with a test address, and confirm that two emails arrive: one to the shop and the auto-reply

## Rollback

1. Restore the old child theme folder kept under another name
2. Restore the Contact Form 7 form and mail settings noted before the work
3. If that does not restore it, restore from the backup taken in step 1
