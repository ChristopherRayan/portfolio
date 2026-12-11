# Managing the portfolio

The site has no admin panel or database. All content lives in files you edit in VS Code;
commit and push, and your host rebuilds the site.

## Where content lives

| To change | Edit |
|---|---|
| Name, title, bio, photo, CV, experience, education, certifications, languages, social links | `src/content/profile.ts` (`profile`) |
| Skills and "Where I can help" services | `src/content/profile.ts` (`skills`, `services`) |
| Projects and case studies | `src/content/projects.ts` |
| Awards, events and milestones | `src/content/recognition.ts` |
| Blog posts | one Markdown file per post in `content/blog/` (copy `_template.md`) |
| Images and documents | `public/uploads/` (projects in `projects/`, awards in `achievements/`) |

Tips:

- Project cards and headers are 16:10. A 1440×900 desktop screenshot fills them exactly.
- The first three projects with `featured: true` appear on the home page.
- An award with `project: 'msambizi'` shows on that project's page and adds an award badge to its card.
- The Writing link appears in the menu automatically once a published post exists.
- `npm test` checks the content files: unique slugs, images that exist, valid dates and project links.

## Running locally

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Configuration

- `NEXT_PUBLIC_SITE_URL`: the public address, for social previews and the sitemap.
- `GMAIL_EMAIL`, `GMAIL_APP_PASSWORD`: the contact form emails messages to this address, with the
  visitor's address as reply-to. Nothing is stored; without these the form reports that messaging
  is unavailable and points visitors to the email link.

Do not commit `.env.local`. The ignored `private-uploads/` folder holds old private documents
and contact attachments from the previous admin system; keep a backup of it outside the repository.

## Checks

```sh
npm test
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment

Deploy with the repository's `portfolio` folder as the project root, and set the two variables above
in the host's environment settings. Every page is pre-rendered at build time; only the contact form
runs on the server.
