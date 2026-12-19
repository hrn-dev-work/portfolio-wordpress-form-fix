# Stack

| Layer | Choice |
|-------|--------|
| CMS | WordPress 7.2, Twenty Twenty-Five 1.6 parent theme |
| Form | Contact Form 7 6.2.6 (form text in `contact-form-7/form.txt`) |
| Child theme | `wp-content/themes/sample-koumuten-child` (CSS, `functions.php`, `assets/confirm.js`) |
| Setup | WP-CLI: `wp eval-file scripts/create-contact-form.php` |
| Mail (staging) | Mailpit |
| Tests | Node built-in test runner (`npm test`) for `confirm.js` pure functions |
| Lint | PHPCS + WordPress Coding Standards 3 (`phpcs.xml.dist`); ESLint `@eslint/js` recommended + Prettier for JS |
| CI | GitHub Actions: `test.yml` (js and php jobs), `secret-audit.yml` |

## Commands

```bash
npm ci && npm run lint && npm run format:check && npm test
composer install && vendor/bin/phpcs
```
