# Muhammad Aqib Shahzad · Portfolio

Next.js 15 (App Router) · React 19 · Tailwind CSS v4 · Motion · TypeScript.
Fully static, so it runs on Vercel's free (Hobby) plan.

## Edit content

All text, skills, experience and projects are in `lib/data.ts`.

- Show a **Download CV** button: put your PDF at `public/cv.pdf` and set `cvUrl: "/cv.pdf"`.
- Hide WhatsApp: set `whatsapp: ""`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

Node 20.19+ or 22 is recommended. The `overrides` entry in `package.json` keeps the build working on Node 20.18.

## Deploy to Vercel (free)

**Option 1: GitHub (recommended)**
1. Create a new GitHub repo, e.g. `portfolio`, and push this folder to it.
2. Go to vercel.com → Add New → Project → import the repo.
3. Framework is auto-detected as Next.js. Click **Deploy**.
4. Every later `git push` redeploys automatically.

**Option 2: Vercel CLI**
```bash
npm i -g vercel
vercel          # preview
vercel --prod   # live
```
