# Deploying to Vercel

Locally the site keeps using `data/academie.db` (SQLite) and the `media/` folder. On Vercel it uses Postgres (Neon) and Vercel Blob, picked automatically from the environment variables.

## 1. Accounts

- GitHub: push this `site/` folder to a **private** repository. `.env`, `data/` and `media/` are git-ignored and never leave your computer.
- Vercel: sign up with GitHub and import the repository (framework: Next.js, root directory: the repo root).
- In the Vercel project → Storage: create a **Neon Postgres** database and a **Blob** store, and connect both to the project. Vercel then adds `DATABASE_URL` and `BLOB_READ_WRITE_TOKEN` itself.

## 2. Environment variables (Vercel → Settings → Environment Variables)

| Variable | Value |
| --- | --- |
| `DATABASE_URL` | Neon **pooled** connection string (host contains `-pooler`), added by the Neon integration |
| `BLOB_READ_WRITE_TOKEN` | added by the Blob integration |
| `PAYLOAD_SECRET` | a new random value: `openssl rand -hex 32` |
| `NEXT_PUBLIC_SERVER_URL` | `https://your-domain.ma` (or the `*.vercel.app` URL until the domain is connected) |
| `OPENAI_API_KEY`, `OPENAI_MODEL` | optional, for the editorial assistant |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | optional, for password-reset emails |

Vercel runs `npm run vercel-build`, which applies the Postgres migrations (`migrations-postgres/`) and then builds the site. The build stops with an error if `DATABASE_URL` is not Postgres.

## 3. Copy the current content (once, before the site goes public)

From this folder on your computer, with the Neon connection string and Blob token from Vercel:

```bash
DATABASE_URL="postgresql://…" npm run cms:migrate
TARGET_DATABASE_URL="postgresql://…" BLOB_READ_WRITE_TOKEN="vercel_blob_rw_…" npm run cms:copy-to-postgres
```

This copies every article, page, book, setting, version and admin account, and uploads the files in `media/`. It refuses to run on a database that already has content; add `-- --replace` to overwrite it. Then redeploy on Vercel.

## 4. Domain

Vercel → Settings → Domains: add `your-domain.ma`, then create the DNS records Vercel shows in the heberfacile DNS zone. Email hosted at heberfacile keeps working (leave the MX records as they are).

## Schema changes later

After changing collections or fields, create the migration for both databases:

```bash
npm run cms:migration:create -- name
DATABASE_URL="postgresql://…local test db…" npm run cms:migration:create -- name
```

## Languages (French, English, Spanish)

French is the original language at the root (`/academie`); English and Spanish live under `/en/…` and `/es/…` (see `proxy.ts`). Every text field in the CMS has a French, English and Spanish version — choose the language in the selector at the top right of the editor. Until a translation exists, visitors see the French text.

- **Automatic translation** needs `OPENAI_API_KEY` in Vercel (Settings → Environment Variables, then redeploy). When a French text is published, its English and Spanish versions are translated in the background (`cms/translate.ts`).
- A language you correct by hand in the editor is marked as manual and is **never** overwritten automatically.
- **Translate everything at once**: on the admin dashboard, the "Traductions" panel shows what is missing and translates it (keep the page open while it runs).
- The migration `20261204_105012_localization` moves the existing texts into the French version; nothing is lost. Vercel applies it automatically during the build (`payload migrate`).
