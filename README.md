# Bhavya Bhatt — minimal student/research portfolio

A complete Next.js + TypeScript project using plain CSS. Designed as a restrained student and researcher portfolio: white background, understated typography, a small personal portrait, education and research-first ordering, concise project entries, and eight case studies. No flashy animations, gradients, coloured tiles, or marketing-style language.

## Start

1. Extract ZIP and open the extracted folder in VS Code. Verify `package.json` is at the top level.
2. In VS Code terminal run `npm install` and then `npm run dev`.
3. Open http://localhost:3000

If an older website is still running on port 3000, stop it in its terminal with **Ctrl+C** before starting this project. Next.js may otherwise use port 3001.

## Edit

- Project summaries, contributions, categories and dates: `data/site.ts`.
- Homepage layout and wording: `app/page.tsx`.
- Colours, spacing and typography: `app/globals.css`.
- Resume: `public/resume.pdf`.
- Portrait: `public/profile.jpg` (shown as a small cropped portrait using CSS; original image is preserved).
- Site metadata: `app/layout.tsx`.

Every entry in `data/site.ts` has a detailed page at `/work/<slug>`. The website currently includes eight project/research pages based on resume history. Do not publish private datasets, unpublished research results, or code you cannot share. Add real screenshots and GitHub/demo links only once you have checked them.

The intro uses the resume wording **Honours B.Sc. double degree in Computer Science and Physics, with a Mathematics minor**. It is deliberately not described as a "double major."

## Publish

Create a new GitHub repository, then run in the project terminal:

```bash
git init
git add .
git commit -m "Build student portfolio"
git branch -M main
git remote add origin https://github.com/Bhavya1435/bhavya-portfolio.git
git push -u origin main
```

If the repository already exists, reuse it and avoid adding a second `origin`. Import the repository at https://vercel.com/new to deploy.

Only `node_modules` and generated build files are excluded from the ZIP.
