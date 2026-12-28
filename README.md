# TGH

TGH displays card rows from a Google Sheet in a searchable, sortable catalog.
The sheet is read on the server with a Google service account; its credentials are
never sent to the browser.

## Connect a Google Sheet

1. In Google Cloud, create a service account and enable the **Google Sheets API**.
2. Create a JSON key for the service account.
3. Copy `.env.example` to `.env`. Set `GOOGLE_SHEETS_SPREADSHEET_ID` to the ID
   in the spreadsheet URL (the text between `/d/` and `/edit`), and set
   `GOOGLE_SHEETS_SHEET_NAME` to the tab containing the catalog (defaults to
   `Items`). Set `GOOGLE_SERVICE_ACCOUNT_EMAIL` and
   `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` from the downloaded service-account JSON
   key. Store the private key as a quoted value with `\n` between key lines.
4. Share your spreadsheet with the service-account email as a **Viewer**.
5. Restart the dev server. Next.js loads the values from `.env` automatically.

Keep `.env` and the downloaded service-account key private. `.env` is
git-ignored; `.env.example` contains placeholders only.

## Deploy on Vercel

Do not upload `.env` or commit it to Git. In Vercel, open the project
**Settings → Environment Variables** and add these server-side variables:

- `GOOGLE_SHEETS_SPREADSHEET_ID` — the spreadsheet ID
- `GOOGLE_SHEETS_SHEET_NAME` — the sheet tab (optional; defaults to `Items`)
- `GOOGLE_SERVICE_ACCOUNT_EMAIL` — the service-account email
- `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` — the private key, including its
  `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----` lines

Select each environment where the catalog should work (Production, Preview,
and/or Development). Paste the private key with its line breaks; if the
dashboard requires a single line, use literal `\n` between key lines. Save the
variables and redeploy. None of these variables should use the `NEXT_PUBLIC_`
prefix.

The sheet must have a header row containing **Name**, **Clover ID**, **Price**,
**Product Code**, and **SKU**. **Alternate Name**, **Description**, **Quantity**,
**Categories** (or **Category**), and **Hidden?** are also read when present.
Category values appear as filter buttons in the catalog. Rows without a name and rows marked
hidden (`TRUE`, `yes`, `1`, or `y`) or with a blank SKU are not shown. The numeric
prefix of each SKU (for example, `727333` from `727333-Normal`) is used to load
the card image from TCGplayer; the full SKU is not shown in the catalog. Blank
prices or quantities are allowed. Price values may be formatted as currency.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
