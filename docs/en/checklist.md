# Pre-work checklist

What to confirm before starting a WordPress fix. Never touch the live site directly; fix things in a staging environment first, then apply.

## 1. What to receive

- [ ] Ask the client to **issue a new** admin account for the work (never borrow the client's own account)
- [ ] If server or FTP access is needed, do not receive passwords in chat; use a password manager share or another safe channel
- [ ] Confirm the scope in writing (which pages, what to fix)

## 2. Backups

- [ ] Back up files (all of `wp-content`) and the database
- [ ] Confirm once, in staging, that the backup can be restored
- [ ] If the hosting company has automatic backups, note their date and time

## 3. Record versions

| Item | What to record |
|---|---|
| PHP | Version (e.g. 8.3) |
| WordPress | Version (e.g. 7.2) |
| Theme | Name and version; whether a child theme is used |
| Plugins | Names and versions (`wp plugin list` or the admin screen) |

If a plugin needs updating, update it in staging first and check display and form submission before doing it on the live site.

## 4. Staging environment

- [ ] Make a copy of the live site locally (e.g. Local) or with the hosting company's staging feature
- [ ] Make sure email cannot leave staging (in Local, mail goes to Mailpit)

## 5. After the work

- [ ] Hand over the change list and procedure ([delivery template](delivery-template.md))
- [ ] After applying to the live site, check display (PC and phone) and form submission together with the client
- [ ] Ask the client to **delete** the work admin account
- [ ] Delete received files and backups from my side
