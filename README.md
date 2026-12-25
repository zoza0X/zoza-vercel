# Zoza — AI Plans Website

A Vite + React starter for a dark/purple AI-plan landing page with a two-step post-link flow, user portal and admin demo.

## Run locally
1. Install Node.js (18+).
2. In this folder run `npm install`
3. Run `npm run dev`

## Deploy to Vercel
1. Upload this project to a GitHub repository.
2. In Vercel choose **Add New → Project** and import that repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. Vercel will give you a `*.vercel.app` address. You can change the project name in Vercel settings.

## Important before publishing
- This is a front-end starter. The submit/unlock flow is a demo and does not verify X posts or issue subscriptions.
- Replace the sample social links and plan URLs in `src/main.jsx` with links you control and are authorized to distribute.
- For real verification, use a trusted backend/serverless function and validate X post ownership there. Never ask visitors for their X password, ChatGPT password, Claude password, API key, or payment-card details.
- The admin screen is a local demo only. It has no authentication and must not be exposed as a real admin system. Add server-side authentication and authorization before using real user data.
- Do not promise third-party subscriptions unless you have confirmed authorization and a genuine redemption process.

## Custom domain
In Vercel project **Settings → Domains**, add a domain you own. A free `vercel.app` subdomain is also available, subject to name availability.
