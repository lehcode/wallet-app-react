This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

The app uses a local system font stack so the build stays self-contained and does not depend on external font downloads.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Wallet App Screenshots

The project deliverable includes two screens:

- `TransactionsList` at `/`
- `TransactionDetail` at `/transactions/[id]`

To capture screenshots locally at a mobile viewport:

1. Run `npm run dev`.
2. Open the app in your browser and switch DevTools to a mobile-sized viewport such as `393 x 852`.
3. Capture the dashboard at `/`.
4. Open any transaction row to navigate to `/transactions/[id]` and capture the detail screen.

Screenshots are intentionally not committed to the repository so they can reflect the latest UI state.

## GitHub CI/CD

The repository includes a GitHub Actions workflow at `.github/workflows/ci-cd.yml`.

- Pull requests to `main` or `master` run `npm ci` and `npm run lint`.
- Pushes to `main` or `master` run lint first and then trigger a Vercel production deployment.

Configure these GitHub repository secrets before enabling deployments:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

The deploy job uses the Vercel CLI with the production flow:

1. `vercel pull --environment=production`
2. `vercel build --prod`
3. `vercel deploy --prebuilt --prod`
