# Mihir Yogi — Portfolio

Personal portfolio with a built-in admin panel. Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4 and MongoDB.

- **Public site** — `/` (hero, selected work, about, experience, contact) and `/projects/<slug>` case studies.
- **Admin panel** — `/admin`: projects (create, edit, reorder, publish/draft, feature), profile & home-page content, experience & education, certifications, and an inbox for contact-form messages. Images and the résumé PDF are uploaded straight from the admin and stored in MongoDB (GridFS), so MongoDB is the only external service.

The previous static site is kept in `_legacy/` for reference and can be deleted once you're happy with the new one.

## Local development

Requires Node.js 20+.

```bash
npm install
cp .env.example .env.local     # then fill in the values (see below)
npm run db:local               # terminal 1: local MongoDB on port 27018, data kept in .data/
npm run seed                   # once: loads your profile, projects and certifications
npm run dev                    # terminal 2: http://localhost:3000
```

Sign in at <http://localhost:3000/admin> with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env.local`.

`npm run seed` only fills empty collections. `npm run seed -- --force` wipes profile, projects, experience and certifications and re-seeds them (messages are kept).

## Environment variables

| Name | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string. Locally `mongodb://127.0.0.1:27018/portfolio`; in production your Atlas URI. |
| `ADMIN_EMAIL` | Email for the admin login. |
| `ADMIN_PASSWORD` | Password for the admin login. Use a long, unique one in production. |
| `SESSION_SECRET` | 32+ random characters used to sign the admin session cookie. `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site (for social-share previews). |

## Deploying to Vercel

1. **MongoDB Atlas** — create a free M0 cluster, a database user, and under *Network Access* allow `0.0.0.0/0` (Vercel uses dynamic IPs). Copy the connection string and add `/portfolio` as the database name.
2. **Seed Atlas once** from your machine:
   ```bash
   MONGODB_URI="mongodb+srv://…/portfolio" npx tsx scripts/seed.mts
   ```
3. **Vercel** — import the repository (framework preset: Next.js) and add the five environment variables above for *Production* (and *Preview* if you use preview deployments). The build reads from MongoDB to prerender pages, so `MONGODB_URI` must be available at build time.
4. Deploy, then sign in at `https://<your-domain>/admin` and upload your résumé and any new photos.

Content changes made in the admin appear on the live site immediately — no redeploy needed.

## Project structure

```
src/
  app/
    (site)/            public pages: home, /projects/[slug]
    admin/(auth)/      login
    admin/(panel)/     admin pages (dashboard, projects, profile, experience, certifications, messages)
    actions/           server actions (auth, contact form, admin mutations)
    api/media/[id]     serves uploaded files from GridFS
    api/admin/upload   authenticated upload endpoint
  components/site/     public UI
  components/admin/    admin UI
  lib/                 db connection, models, cached data reads, session, media storage
  proxy.ts             redirects unauthenticated /admin requests to the login page
scripts/
  local-db.mts         local MongoDB for development
  seed.mts             seed content
```
