# Running the portfolio

Run commands from the `portfolio` directory.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Without a configured MongoDB connection, public pages use the existing local portrait, resume, and project artwork, with empty states for unpublished content. Database writes are unavailable until configured; messages never report false success.

## Configuration

Set values from [.env.example](.env.example):

- `MONGODB_URI`: MongoDB connection string.
- `NEXTAUTH_SECRET`: a long random secret, required for admin authentication.
- `NEXTAUTH_URL`: the deployment's actual HTTPS address.
- `NEXT_PUBLIC_SITE_URL`: the same public address, used for social metadata and the sitemap.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH`: admin credentials. Generate a bcrypt hash locally; never commit plaintext passwords.
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`: required for production uploads.
- `GMAIL_EMAIL`, `GMAIL_APP_PASSWORD`: optional SMTP notifications. Messages are saved in MongoDB independently of email delivery.

Copy only the example environment file into version control. Do not commit `.env.local` or private documents.

## Uploads and privacy

Public image/resume uploads require an authenticated session and `purpose=media`. Contact attachments accept PDF, JPEG, PNG, WebP, and GIF files up to 10 MB each, with at most five attached per message. The server checks file signatures and request size.

Contact attachments are stored in authenticated Cloudinary storage in production and in ignored `private-uploads/attachments` locally. Only authenticated admins can download through `/api/attachments/[file]`. The portfolio's pre-existing identity document and invoice images were relocated into the ignored `private-uploads` directory. Keep backups of these files separately.

The built-in request limiter operates per process. A deployment with several instances should use a shared rate limit store and enforce matching upload limits at the hosting layer. Unsubmitted uploads should be cleaned up periodically.

## Checks

```sh
npm test
npx tsc --noEmit
npm run build
npm run lint
```

## Deployment

Deploy this Next.js app with the repository's `portfolio` folder as the project root. Configure MongoDB, Cloudinary, authentication, and the final site address in your host's environment settings. Set database network access according to the host's supported outbound networking.

Local disk storage is for development only. Production upload endpoints return an explicit unavailable response without Cloudinary configuration. After deploying, verify login, saving profile content, contact delivery, and attachment downloads with your configured services.

## Dependency maintenance

The npm overrides select patched Nodemailer and PostCSS selector parser releases. Auth.js currently declares an older optional mailer peer range; this app uses credentials authentication and calls Nodemailer's SMTP transport directly. Verify SMTP delivery when configuring credentials.

The public app and updated API/security files pass the scoped ESLint check. The repository-wide lint command still reports existing typing issues in legacy admin components and scripts; the production build and TypeScript check pass.
