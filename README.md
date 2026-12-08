# Thubelihle Cyprian Mdluli (TCM) — Developer Portfolio

Personal software developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Lucide React**. Designed as a clean, static, mobile-first portfolio website compatible with **Visual Studio Code**, **Node.js**, and **GitHub Pages**.

---

## Architecture Overview

To keep the codebase easy to understand and maintain as you grow:

- **Editable Data Separation (`src/data/`)**: Personal details, projects, skills, education, certificates, and journey milestones live in typed TypeScript modules rather than being hardcoded inside UI components.
- **Modular Components & Sections (`src/components/`, `src/sections/`, `src/pages/`)**: Each section of the portfolio is isolated in its own component so layout updates remain clean and localized.
- **Pure Utility Functions (`src/utils/portfolioFilters.ts`)**: Project filtering, skill filtering, contact validation, `mailto:` generation, and hash routing are separated from React components and verified with unit tests (`src/utils/portfolioFilters.test.ts`).
- **Static-First Deployment**: No private backend, database, or paid API keys are required. Routing uses hash-based URLs (`#projects`, `#/project/ekhaya-student-village`) so deep links and page refreshes work reliably on GitHub Pages.

---

## Project Structure

```text
├── .github/workflows/deploy.yml     # GitHub Pages automatic deployment
├── public/
│   ├── documents/                   # Replaceable CV PDF
│   ├── images/                      # Replaceable profile photograph
│   ├── favicon.ico                  # Custom TCM monogram icon
│   └── favicon.svg                  # Vector TCM monogram icon
├── src/
│   ├── assets/images/               # Project UI showcase visuals
│   ├── components/                  # Navbar, Footer, ThemeToggle, SafeImage, Modals
│   ├── data/                        # Editable profile, skills, projects, education, journey
│   ├── hooks/                       # useTheme, useRouter
│   ├── pages/                       # ProjectDetailPage, NotFoundPage
│   ├── sections/                    # Hero, About, Skills, Projects, Education, Journey, Services, Contact
│   ├── types/                       # TypeScript interfaces
│   ├── utils/                       # Filtering, validation, routing + unit tests
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                       # SEO, OpenGraph, Schema.org metadata
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Opening & Running Locally in Visual Studio Code

### Prerequisites
- [Node.js](https://nodejs.org/) (v20 or newer recommended)
- [Visual Studio Code](https://code.visualstudio.com/)

### Steps
1. Extract the project folder (or clone your repository) and open the folder in **Visual Studio Code** (`File -> Open Folder...`).
2. Open the integrated terminal in VS Code (`Ctrl + \`` or `Terminal -> New Terminal`).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000` in your browser.
6. Run TypeScript checks and production build verification anytime:
   ```bash
   npm run lint
   npm run build
   ```
7. Run the unit tests for filtering, validation, and routing:
   ```bash
   npx tsx --test src/utils/portfolioFilters.test.ts
   ```

---

## Customizing Your Content

### 1. Replace Your Profile Photograph
1. Save your portrait photo inside `public/images/` (for example, `public/images/profile.jpg`).
2. Open `src/data/profile.ts` and update `avatarUrl`:
   ```ts
   avatarUrl: './images/profile.jpg',
   ```

### 2. Replace Your CV PDF
1. Export your CV as a PDF and save it under `public/documents/` (or overwrite `public/documents/Thubelihle-Mdluli-CV.pdf`).
2. Update `cvUrl` and `cvFilename` in `src/data/profile.ts` to point to your active CV file.

### 3. Add Your Email, GitHub, and LinkedIn Links
Open `src/data/profile.ts`:
- Update `email` with your real public contact email address.
- Paste your real URLs into `githubUrl` and `linkedinUrl`. Whenever either field is empty (`""`), the UI automatically hides that link.

### 4. Update Projects & Add Screenshots
Open `src/data/projects.ts`:
- Edit project overviews, features, technologies, and `status` labels.
- Add real `githubUrl` or `demoUrl` links when ready.
- Import new screenshots from `src/assets/images/` (or reference files in `public/images/`) and add them to the project's `gallery` array.

### 5. Update Skills, Education & Certificates
- **Skills**: Edit `src/data/skills.ts` to update skill levels (`'Exploring' | 'Foundational' | 'Practicing' | 'Developing'`) or add new technologies.
- **Education & Certificates**: Edit `src/data/education.ts` to add completion dates or verified `credentialUrl` links.
- **Development Journey**: Edit `src/data/journey.ts` to record new milestones.

---

## Publishing to GitHub & GitHub Pages

1. Create a new repository on GitHub (for example, `portfolio`).
2. In your VS Code terminal, initialize Git and push to `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, open your repository and go to:
   **Settings -> Pages -> Build and deployment -> Source** and select **GitHub Actions**.
4. GitHub Actions (`.github/workflows/deploy.yml`) will automatically install dependencies, run `npm run build`, and publish your site whenever you push to `main`.
5. Wait 1–2 minutes for the workflow to complete, then open the published GitHub Pages URL displayed in the Actions tab or repository Pages settings.
