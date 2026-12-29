# Pappala Sai Anil Kumar — Portfolio

Personal portfolio website for **Pappala Sai Anil Kumar** (**Generative AI & AI/ML Engineer | Data Science Enthusiast**), built with **Astro 7** and **Tailwind CSS v4** using the **Grunge** aesthetic template.

## Tech Stack

- **Framework:** Astro `^7.2.5`
- **Styling:** Tailwind CSS `^4.1.17` (`@tailwindcss/vite`, `tailwindcss-noise`)
- **Typography:** `Road Rage` (`--font-grunge`) & `JetBrains Mono` (`--font-mono`) via Astro Fontsource
- **SEO & Sitemap:** `@astrojs/sitemap`, Open Graph, JSON-LD structured data

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   └── resume/
│       └── Pappala_Sai_Anil_Kumar_Resume.pdf
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── bg.jpg
│   │   │   └── profile-placeholder.svg   # Swap with your photo in next version
│   │   ├── ui/
│   │   │   ├── barcode.svg
│   │   │   ├── symbol.svg
│   │   │   └── symbolWhite.svg
│   │   └── work-card/
│   │       ├── vinyldisk.png
│   │       └── vinyltexture.jpg
│   ├── components/
│   │   ├── elements/                     # Container, Dropdown, Heading, ImageContainer, Link, ResumeDropdown, Text, Work
│   │   ├── global/                       # BaseHead, Footer, Navigation, Seo, Wrapper
│   │   └── sections/
│   │       ├── about/                    # Intro, Education
│   │       ├── contact/                  # Intro, ContactDetails, ContactItem
│   │       ├── home/                     # Hero, SelectedWorks, Skills, About, CompetitiveProgramming, CertificationsLeadership, ContactCta
│   │       └── works/                    # Pagination
│   ├── content/
│   │   └── projects/
│   │       └── _project-template.md.example
│   ├── data/
│   │   └── portfolio.ts                  # Centralized profile, skills, stats, certifications, leadership, education & contact data
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── 404.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── index.astro
│   │   └── projects/
│   │       ├── [...page].astro
│   │       └── [page].astro
│   ├── styles/
│   │   ├── global.css
│   │   └── markdown.css
│   └── content.config.ts                 # Expandable Astro content collection schema for projects
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Easy Content Updates

1. **Personal Details, Skills, Competitive Programming, Certifications, Leadership & Education:**
   Edit [src/data/portfolio.ts](src/data/portfolio.ts) — all sections read from this single file.
2. **Profile Photograph:**
   Place your photo (e.g., `profile.jpg`) inside `src/assets/images/` and update the `profilePlaceholder` import in `src/components/sections/home/Hero.astro`, `src/components/sections/home/About.astro`, and `src/components/sections/about/Intro.astro`.
3. **Resume PDF:**
   Replace `public/resume/Pappala_Sai_Anil_Kumar_Resume.pdf` with your latest PDF (keeping the same filename) to update the Download Resume button automatically.
4. **Adding Projects:**
   Copy `src/content/projects/_project-template.md.example` to `src/content/projects/<your-slug>.md`, add screenshots under `src/content/projects/images/<your-slug>/`, and fill in the frontmatter (`title`, `slug`, `category`, `year`, `description`, `techStack`, `features`, `architecture`, `featuredImage`, `screenshots`, `githubUrl`, `liveDemoUrl`). No component edits required.

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

### Production Build & Preview

```bash
npm run build
npm run preview
```

## Deploying to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio build"
git branch -M main
git remote add origin https://github.com/Saianilkumar-01/<your-repo-name>.git
git push -u origin main
```

## Deploying to Vercel

1. Push the repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Vercel automatically detects **Astro** (`npm run build`, output directory `dist`).
5. Click **Deploy**, then update `site` in `astro.config.mjs` to match your live Vercel domain for accurate canonical URLs and sitemaps.

## License & Attribution

- Portfolio customization © 2026 Pappala Sai Anil Kumar.
- Based on the **Grunge** Astro & Tailwind CSS template by [Jess Gaspar](https://github.com/jessgaspardev), licensed under the [MIT License](LICENSE).
