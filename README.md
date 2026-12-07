# Know Khushi Better

Next.js App Router, JavaScript, Tailwind, Framer Motion and MongoDB Atlas.

## Configure and run

Copy .env.example to .env.local without overwriting existing generated secrets. Configure MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD. Run npm install, then:

    node --env-file=.env.local scripts/create-admin.js
    npm run dev

Open /admin/login. Admin provisioning requires a unique password of at least 16 characters. The project uses MongoDB sessions; optional Firebase credential placeholders are unused and must remain server-only. SESSION_SECRET and IP_HASH_SECRET belong only in the ignored .env.local or server environment, never source code.

## Local photographs

Optimized photographs are stored in public/images/khushi/. Admin uploads are resized, stripped of metadata and encoded as WebP. MongoDB retains captions, alt text, display order and hero selection. Upload a replacement, select it as hero if desired, then delete the old photograph using the admin controls. Back up both MongoDB and the local image directory.

No cloud image service is required. Existing photo records are preserved. To migrate previously hosted files, copy their original image bytes to public/images/khushi/ using the basename of each record's path (for example khushi/abc.webp becomes public/images/khushi/abc.webp). Missing local files do not cause metadata to be silently deleted.

Use a Node.js host with a writable persistent disk for runtime photo management. Vercel can serve bundled local images, but its read-only deployment filesystem cannot persist admin uploads or deletions. A persistent storage solution requires a separate deployment decision; none is configured here.

## Verification

Run npx next build --webpack. Configure MongoDB before verifying authenticated admin workflows, real submissions, photo metadata and hero selection. The form contains exactly four sections with three questions each; review opens from section four.
