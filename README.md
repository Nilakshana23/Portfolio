# Nilakshana Ledsumikanthan — Developer Portfolio

React, TypeScript, Tailwind CSS, Lucide React, and Framer Motion.

## Run locally

Open this folder in VS Code and run:

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal.

## Edit the portfolio

Edit `src/content.ts` for the profile, skills, projects, statistics, and education. Put your CV, profile photo, and project screenshots in a `public` folder and set their paths in the content file, for example `/cv.pdf` or `/profile.webp`. Add your real project URLs and email there too. With an email address configured, the form opens the visitor's email app to complete delivery.

## Push to GitHub

Create an empty GitHub repository, then run these commands from this folder. Replace YOUR_USERNAME and YOUR_REPO with your repository details.

```sh
git init
git add .
git commit -m "Build developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## Deploy

Import the GitHub repository into a static hosting provider that supports Vite. Set the build command to `npm run build` and the publish directory to `dist`. Once deployment succeeds, copy the URL provided by the host.

To check the production build locally, run `npm run build` and then `npm run preview`.
