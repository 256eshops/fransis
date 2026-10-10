<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/716fc872-0dc8-450c-a404-fe2ea5bb6182

## Run Locally

**Prerequisites:** Node.js and a PostgreSQL database with the `data_records` table from `prisma/schema.prisma`.


1. Install dependencies:
   `npm ci`
2. Copy env template and configure secrets:
   `cp .env.example .env`
3. Set `PRISMA_DATABASE_URL`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, and `CLERK_SECRET_KEY` in `.env`.
   Existing deployments that use `DATABASE_URL` continue to work.
4. Generate the Prisma client:
   `npx prisma generate`
5. Run the app:
   `npm run dev`

All signed-in collectors can read submissions from the same `data_records` table. Each record keeps its collector attribution; only reviewers and admins can change review status.


## Prisma database

Use your Prisma Data Platform/PostgreSQL URI in local development:

```env
PRISMA_DATABASE_URL="postgres://USER:PASSWORD@HOST:5432/postgres?sslmode=require"
```

> Do not commit real credentials into the repository. Keep them only in `.env`.
