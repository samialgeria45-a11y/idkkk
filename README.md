<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/13KB4o-gl6yozZl4AW4yi-X2wEPs9SjTM

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy (GitHub Pages)

This repository includes a GitHub Actions workflow that builds the app with Vite and publishes the `dist` folder to the `gh-pages` branch on push to `main`.

- Push your code to the `main` branch on GitHub. The workflow runs automatically on push to `main` and on manual dispatch.
- After the workflow completes, enable GitHub Pages in your repository settings and choose the `gh-pages` branch as the source (the workflow will create/update that branch).

To build and preview locally:
```
npm ci
npm run build
npm run preview
```
