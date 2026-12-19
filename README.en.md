# Sample: three cases of fixing a small company website's contact form in a staging environment

[![日本語](https://img.shields.io/badge/%E6%97%A5%E6%9C%AC%E8%AA%9E-57606a?style=for-the-badge)](./README.md) [![English](https://img.shields.io/badge/English-0969da?style=for-the-badge)](./README.en.md)

## What it is

A record of **deliberately causing and then fixing** three common contact form problems on a company website built with WordPress.
A staging site for a fictional company, "Sample Construction (fictional)", was set up, and the work follows the flow **backup → find the cause and fix it in staging → deliver with a change list and procedure**.

| Case | Symptom | Result |
|---|---|---|
| 1 | The form overflows to the right on phones | It fits the screen width |
| 2 | Customers do not receive the auto-reply email | Two emails arrive: one to the shop and the auto-reply |
| 3 | Missing fields and no confirmation screen | Added phone, preferred date, consent, and a confirmation screen |

## Who it is for

- Small companies and shops with a WordPress site that have trouble with forms or layout
- People who want a small fix without hiring a web agency

## What I can do

- Find the cause of layout problems and fix them with child theme CSS (the parent theme is never edited)
- Review Contact Form 7 mail settings so auto-replies arrive
- Add form fields, a confirmation screen, and spam protection
- Hand over a pre-work checklist, change list, and procedure to apply the fix

## What it deliberately does not do

- **I never touch the live site directly.** Fixes are made and checked in staging, then applied with a written procedure.
- No paid themes and no code from other people's sites. Only the free official theme (Twenty Twenty-Five) and a child theme I wrote.
- Server mail settings (SPF, DKIM) are changed by the client in the hosting company's screens. I provide the steps.
- **The site is entirely fictional.** Company names, people, and email addresses do not exist.

## How the work goes

```mermaid
flowchart LR
    A[Pre-work check<br>backup, versions] --> B[Copy the live site<br>to staging]
    B --> C[Reproduce the symptom<br>and find the cause]
    C --> D[Fix in child theme<br>and settings]
    D --> E[Check on phone, PC,<br>and email]
    E --> F[Deliver change list<br>and procedure]
```

What to confirm before starting is in the [pre-work checklist](docs/en/checklist.md), and the documents I hand over are in the [delivery template](docs/en/delivery-template.md).

## Case 1: the form overflows to the right on phones

![Phone display before and after](docs/screenshots/1-mobile-before-after.png)

- **Symptom**: on a phone, the input fields run off the right edge of the screen and cannot be filled in completely.
- **How the cause was found**: in Chrome DevTools, switch to phone width (375px), select the overflowing element, and look at the CSS applied. CSS added by a previous developer fixed the form table width at `640px`. The label column also had `white-space: nowrap`, so it never wrapped.
- **Fix**: in the child theme's `style.css`, set the table width to `100%`, and at 600px or less stack labels and inputs vertically. Inputs use `box-sizing: border-box` to stay inside their box. The font size is 16px so iPhones do not zoom in while typing.
- **Result**: at 375px, everything fits and can be filled in.

```css
/* Before */
.contact-table { width: 640px; }
.contact-table th { width: 180px; white-space: nowrap; }

/* After (excerpt) */
.contact-table { width: 100%; }
@media (max-width: 600px) {
	.contact-table th,
	.contact-table td { display: block; width: 100%; box-sizing: border-box; }
}
```

## Case 2: customers do not receive the auto-reply

![Email before and after](docs/screenshots/3-mail-before-after.png)

- **Symptom**: the form says "sent", but customers never receive an auto-reply. Mail to the shop sometimes lands in spam.
- **How the cause was found**: submit the form in staging and check the received mail in Mailpit (a tool that catches mail without sending it out). Only one email, to the shop, arrived. The Contact Form 7 settings had two causes.
  1. The auto-reply (Mail (2)) was disabled
  2. The sender of the shop's email was the customer's own address (`[your-email]`). Mail that claims to be from someone else's domain tends to be flagged or rejected by the receiver's SPF and DMARC checks. Contact Form 7's configuration check also showed "Sender email address does not belong to the site domain."
- **Fix**:
  - Set the sender to an address on the site's domain (`wordpress@<site domain>`) and put the customer's address in `Reply-To`. The shop can still just press "Reply" to answer the customer
  - Enable the auto-reply, also sent from the site's domain
- **Result**: two emails arrive, one to the shop and the auto-reply (image above).
- **On the live server** (explained only, in this sample):
  - If PHP mail on the server is unreliable, send through the hosting company's SMTP, Google Workspace, or Microsoft 365 with a plugin such as WP Mail SMTP
  - Add SPF (the list of servers allowed to send) and DKIM (a digital signature) to the domain's DNS; DMARC is also recommended. Since February 2024, Gmail requires senders to set up SPF or DKIM (and SPF, DKIM, and DMARC for bulk senders)
  - The client makes these settings in the hosting or DNS screens, and I provide the steps

## Case 3: missing fields and no confirmation screen

![Form before and after](docs/screenshots/2-form-before-after.png)

- **Request**: ask for a phone number and a preferred contact date, show a screen to check the content before sending, and reduce spam.
- **Fix**:
  - Added phone (`[tel]`), preferred contact date (`[date]`, no past dates), and consent to the privacy policy (`[acceptance]`) to the Contact Form 7 form. The full form is in [`contact-form-7/form.txt`](contact-form-7/form.txt)
  - **Confirmation screen**: Contact Form 7 has none, so a small script was added to the child theme ([`confirm.js`](wp-content/themes/sample-koumuten-child/assets/confirm.js)). The order becomes "check your input" → confirmation screen → "send". If a required field is empty, it does not move to the confirmation screen. Values are shown as text, never as HTML. If the script does not run, the normal send button appears
  - The script loads only on pages with the form (other pages stay light)
- **Spam protection**: use Cloudflare Turnstile (free, no picture puzzles), which is built into Contact Form 7. For a form with an auto-reply and no spam protection, Contact Form 7 warns "Unsafe email config is used without sufficient protection." Setup steps (the client issues the keys in their own Cloudflare account):
  1. In the Cloudflare dashboard, create a Turnstile widget and register the site's domain
  2. Enter the site key and secret key in WordPress under "Contact" → "Integration" → Cloudflare Turnstile
  3. Submit the form once and confirm it arrives

## What was checked

| Item | How it was checked |
|---|---|
| Phone display | Displayed at 375px width and compared before and after in images |
| Email | Submitted the real form and checked sender, recipient, and Reply-To of both emails (shop and auto-reply) in Mailpit |
| Confirmation screen | Ran through input → confirm → send |
| Confirmation script | 7 Node.js tests for the display text and required-field check |
| Code style | PHP with WordPress Coding Standards (PHPCS); JavaScript with ESLint and Prettier |

Tested with: WordPress 7.2 / Contact Form 7 6.2.6 / Twenty Twenty-Five 1.6 / PHP 8.3

## Tests

[![test](https://github.com/hrn-dev-work/portfolio-wordpress-form-fix/actions/workflows/test.yml/badge.svg)](https://github.com/hrn-dev-work/portfolio-wordpress-form-fix/actions/workflows/test.yml) [![secret-audit](https://github.com/hrn-dev-work/portfolio-wordpress-form-fix/actions/workflows/secret-audit.yml/badge.svg)](https://github.com/hrn-dev-work/portfolio-wordpress-form-fix/actions/workflows/secret-audit.yml)

```bash
npm ci && npm test        # confirmation script (7 tests)
composer install && vendor/bin/phpcs   # WordPress Coding Standards
```

## Reproduce it on your computer

1. Create a new site in [Local](https://localwp.com/) (free)
2. Under "Plugins" → "Add New", install and activate Contact Form 7
3. Copy `wp-content/themes/sample-koumuten-child` from this repository into the site's `wp-content/themes/`, and activate it under "Appearance" → "Themes"
4. In Local's "Open site shell", move to this repository's folder and run `wp eval-file scripts/create-contact-form.php` (creates the form and the contact page)
5. Submit from the contact page and confirm in Local's "Mailpit" that two emails arrive

## Technologies used

WordPress 7.2 / Contact Form 7 6.2.6 / Twenty Twenty-Five with a child theme (CSS, PHP, JavaScript) / WP-CLI / Mailpit / PHPCS (WordPress Coding Standards 3) / ESLint and Prettier / Node.js (tests) / GitHub Actions

## Main files

| File | Role |
|---|---|
| `wp-content/themes/sample-koumuten-child/style.css` | Form layout (case 1) and confirmation screen styles |
| `wp-content/themes/sample-koumuten-child/functions.php` | Loads the styles and the confirmation script |
| `wp-content/themes/sample-koumuten-child/assets/confirm.js` | Confirmation screen (case 3) |
| `contact-form-7/form.txt`, `form-before.txt` | The form after and before the fix |
| `scripts/create-contact-form.php` | Creates the form (with mail settings) and page on a staging site |
| `docs/en/checklist.md`, `docs/en/delivery-template.md` | Pre-work checklist and delivery template |

Only the child theme and documents are on GitHub. WordPress itself and the database are not.

Notes for agents (AI) are in English only (`CONTEXT.md`, `docs/agents/`).

---

Author: HRN (portfolio sample)
