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

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# DC6_Activity
# DC6_Activity
# DC6_activity

## Lab 2: Dynamic Routes, Loading, and Error

### 1. Why do we await `params` in Next.js 16?
In Next.js 16, `params` is passed as a `Promise` rather than a plain object. Awaiting `params` lets Next.js stream parts of a page and resolve route parameters asynchronously on the server instead of blocking the entire render before parameters are read.

### 2. When does `loading.tsx` show, and when does `error.tsx` show?
`loading.tsx` shows automatically while a route segment (such as an async `page.tsx` waiting on data or a delay) is still loading and rendering. `error.tsx` shows when an uncaught runtime error happens inside that route segment or its child segments, displaying a fallback UI instead of crashing the whole app.

### 3. Why must `error.tsx` start with `"use client"`?
`error.tsx` acts as a React Error Boundary, which catches errors during rendering and handles interactive recovery on the client (like clicking the **Try again** button to call `retry()`). Because Next.js App Router components are Server Components by default, `"use client"` is required so it runs in the browser as a Client Component.


