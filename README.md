# Suraj Ingale — Developer Portfolio

Personal developer portfolio for **Suraj Ingale**, Full Stack Software Developer based in Pune, Maharashtra, India.

Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Three.js / React Three Fiber, and an interactive Spline 3D hero scene.

## Highlights

- **Light & Dark Theme**: Light-first default with semantic CSS variables integrated into Tailwind CSS, persisted in `localStorage`, and flash-free initial load.
- **Centralized Content**: All portfolio data lives in typed modules under `src/data/` (`profile.ts`, `navigation.ts`, `projects.ts`, `experience.ts`, `skills.ts`, `education.ts`).
- **Performance Optimized**: Lazy-loaded 3D Hero (`iframe` with static fallback), viewport-aware `ThreeDWave` particle background, manual vendor chunking, and `prefers-reduced-motion` support.
- **Accessible & Responsive**: Semantic HTML, skip-to-content link, keyboard navigation, `aria-expanded` project details, and responsive layouts from `320px` to `1920px`.

## Project Structure

```text
.github/workflows/
└── deploy.yml        # GitHub Pages CI/CD workflow
src/
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── motion/       # Reveal animation wrapper
│   ├── three/        # ThreeDWave particle background
│   └── ui/           # MonogramLogo, SectionHeader, ResumeButton, ProjectVisual
├── data/             # Typed portfolio content
├── hooks/            # useTheme
├── sections/         # Hero, Highlights, About, Projects, Experience, Skills, Workflow,
│                     # EngineeringHighlights, CurrentlyExploring, Education, Contact
├── types/            # TypeScript interfaces
├── utils/            # Resume download helper
├── App.tsx
├── main.tsx
└── index.css
public/
├── assets/resume/    # Place Suraj_Ingale_Resume.pdf here
├── 404.html          # GitHub Pages SPA fallback redirect
├── favicon.svg
└── robots.txt
```

## Resume Setup

Place the resume PDF at:

```text
public/assets/resume/Suraj_Ingale_Resume.pdf
```

`src/utils/resume.ts` resolves the file relative to `import.meta.env.BASE_URL`, checks for a valid PDF response before triggering a download, and displays a graceful status message if the file has not been added yet.

## Local Development

```bash
npm ci               # Install exact dependencies
npm run dev          # Start local development server
npm run typecheck    # Run TypeScript type checking
npm run lint         # Run ESLint
npm run build        # Build production bundle to dist/
npm run preview      # Preview production build
```

## GitHub Pages Deployment

The default Vite base path is `/`, which supports local previews, Vercel, and custom domains. The GitHub Pages workflow sets `VITE_BASE_PATH=/Suraj-s_Portfolio/` during its build so repository-hosted assets continue to resolve correctly.

### Setup Steps on GitHub

1. Push your changes to the `main` branch of `SurajIngale/Suraj-s_Portfolio`.
2. In the GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait for the **Deploy Portfolio to GitHub Pages** workflow to finish; the site will be live at `https://surajingale.github.io/Suraj-s_Portfolio/`.

### Future Custom Domain

When connecting a custom domain (e.g. `surajingale.dev`):
1. Configure the custom domain in **Settings → Pages** and add `public/CNAME` if needed.
2. Set `VITE_BASE_PATH: '/'` in `.github/workflows/deploy.yml` under the `Build production bundle` step's `env:`.

## Vercel Deployment

Vercel should use the standard project settings detected from this repository:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm ci`

No `VITE_BASE_PATH` environment variable is required on Vercel. If one already exists in the Vercel project, remove it or set it to `/`, then redeploy without the build cache.

To change the generated `*.vercel.app` address, rename the project under **Vercel → Project Settings → General → Project Name**. A concise option such as `suraj-ingale` or `suraj-ingale-portfolio` is preferable if available. For a purchased domain, add it under **Project Settings → Domains** and follow Vercel's DNS instructions.
