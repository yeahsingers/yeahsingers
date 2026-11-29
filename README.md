# YeahSingers

A minimal Astro static website with Sveltia CMS and GitHub Pages deployment.

## Local development
1. Install Node.js 22 or newer.
2. Run `npm install`.
3. Run `npm run dev`.

## CMS
After deployment, open `/admin/` and sign in using a GitHub personal access token. Give the token access only to this repository with Contents: Read and write. Do not publish the token or put it in source files.

## Domain
The `yeahsingers.us` domain is configured in Astro's site setting. Add a `CNAME` file containing `yeahsingers.us` in the deployed site output or configure the custom domain in GitHub Pages.
