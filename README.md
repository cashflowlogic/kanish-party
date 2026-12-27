# Kanish's birthday invitation

How it works: GitHub Pages (website) → Google Apps Script (checks and saves) → private Google Sheet → download as Excel. All free.

Folders: `index.html`, `style.css`, `script.js`, `config.js`, `images/`, `apps-script/Code.gs`

## 1. Spreadsheet and backend
1. Create a new Google Sheet. Keep sharing **Restricted**.
2. Extensions → Apps Script. Replace the code with `apps-script/Code.gs` and save.
3. In Project Settings set your time zone.
4. Deploy → New deployment → Web app. Execute as **Me**, access **Anyone**. Authorise it.
5. Copy the `/exec` URL into `scriptUrl` in `config.js`. It is not a password.
If you edit the code later: Deploy → Manage deployments → Edit → New version.

## 2. Values to replace
- `config.js`: date, time, venue, address, mapUrl, message, scriptUrl
- `index.html`: YOUR-USERNAME in `og:image` and `og:url` (and `kanish-party` if your repo name differs)
- `images/kanish.jpg`: Kanish's photo, about 800×800, under 200 KB
- `images/theme.jpg`: your themed picture, about 800×800, under 200 KB
- `images/og-image.jpg`: replace the placeholder with a 1200×630 picture showing Kanish, under 300 KB

## 3. GitHub Pages
1. Create a **public** repository named `kanish-party`.
2. Add file → Upload files. Drag in everything inside this folder, then Commit.
3. Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save.
4. Your link: `https://YOUR-USERNAME.github.io/kanish-party/`

The site, photos and address are visible to anyone with the link. RSVPs are not.

## 4. Test
1. Open the live link on your phone and send a "Yes" RSVP.
2. Check the `RSVPs` tab for a new row.
3. Send a "No" with another name: both counts should be 0.
4. Send the first one again: you should see "already have an RSVP" and no new row.
5. In the Sheet: File → Download → Microsoft Excel (.xlsx). Open it and check the rows.
6. Delete the test rows.

## 5. Excel
Download the .xlsx whenever you want the latest list (step 5). The download is a snapshot and does not update itself; keep the Sheet as the master copy.
If rows must appear in Excel by themselves, the alternative is a Power Automate flow (HTTP request trigger → Add a row into a table, on OneDrive). That trigger is premium: about US$15 per user per month, billed yearly, plus tax. It needs different backend code.

## 6. Link preview
Paste the link into a WhatsApp chat with yourself and wait for the card before sending. To check or refresh the tags use https://developers.facebook.com/tools/debug/ (Scrape Again). If WhatsApp shows an old preview, share the link with `?v=2` on the end. Instagram may show a plain link in messages.

Message to paste with the link:

> Dear Friends & Family ❤️
>
> All aboard! 🚂 Kanish is turning FOUR, and we would love to celebrate his special day with you!
>
> Join us for a day filled with happiness, laughter and beautiful memories.
>
> You're invited! 🎈🎂
>
> Please click the link below to view the invitation and RSVP.

Spam protection is basic (hidden trap field, server checks, 500-row limit).
