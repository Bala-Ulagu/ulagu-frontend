<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/4b39443a-6cd0-48e8-b034-2abaa2b203ed

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy to GitHub Pages

Push to the `main` or `master` branch, or run the **Deploy to GitHub Pages**
workflow manually from the Actions tab. In the repository settings, set
**Pages → Build and deployment → Source** to **GitHub Actions**. The workflow
builds the Vite frontend and deploys it to Pages.

The site URL is `https://<owner>.github.io/<repository>/` (or
`https://<owner>.github.io/` for an owner site). The Vite build uses the
repository name automatically as the project-site base path.

GitHub Pages hosts static files only. Login, account management, and API-based
waitlist submission require the backend server to be hosted separately; the
waitlist's Google Forms fallback remains available.
"# ulagu-frontend" 
