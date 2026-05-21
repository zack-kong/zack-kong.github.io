# KONG Runze (Zack) — Academic Portfolio

Personal academic portfolio website built with React, Vite, TypeScript, and Tailwind CSS. Deployed via GitHub Actions to GitHub Pages.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Deployment**: GitHub Actions → GitHub Pages

## Project Structure

```
self_web/
├── public/                  # Static assets
│   ├── favicon.svg
│   └── resume.pdf           # Placeholder for CV
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── MotionWrapper.tsx
│   │   ├── SectionTitle.tsx
│   │   ├── BibtexPopover.tsx
│   │   ├── CitationIcon.tsx
│   │   └── GitHubIcon.tsx
│   ├── pages/               # Page components
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Publications.tsx
│   │   ├── CourseNotes.tsx
│   │   ├── Projects.tsx
│   │   └── Contact.tsx
│   ├── data/                # Data files (easy content management)
│   │   ├── publications.ts
│   │   ├── courses.ts
│   │   └── projects.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .github/workflows/       # GitHub Actions deployment
│   └── deploy.yml
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── package.json
```

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

The site is automatically deployed to GitHub Pages on every push to the `main` branch via GitHub Actions.

### Manual Setup

1. Create a GitHub repository named `zack-kong.github.io`
2. Push the code to the `main` branch
3. In the repo settings, go to **Pages** and set:
   - Source: **GitHub Actions**
4. The workflow will automatically build and deploy on every push

### Custom Domain (Optional)

To use a custom domain:
1. Add a `CNAME` file in the `public/` directory with your domain
2. Configure DNS settings with your domain provider

## Content Management

All site content is data-driven. Edit these files to update content:

- [`src/data/publications.ts`](src/data/publications.ts) — Add/edit publications
- [`src/data/courses.ts`](src/data/courses.ts) — Add/edit courses
- [`src/data/projects.ts`](src/data/projects.ts) — Add/edit projects

## License

MIT © KONG Runze
