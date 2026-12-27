# Nature's Hidden Order (React)

Soft golden-hour nature learning site, built with React and Vite. Styles live in `src/style.css`.

## Run locally

Install Node.js, then in this folder run:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal. To build: `npm run build`.

## Publish on GitHub Pages

1. Create a public GitHub repository called `nature-website`.
2. Upload/push all project files, including `.github/workflows/deploy.yml` and the generated `package-lock.json` (created by `npm install`). Do not upload `node_modules`.
3. In GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Push to `main`; the workflow builds and publishes the site.
5. Visit `https://YOUR-USERNAME.github.io/nature-website/`.

If your repository has another name, change `base` in `vite.config.js` to `'/YOUR-REPO-NAME/'`.
