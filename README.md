# Thubelihle Cyprian Mdluli (TCM) — Developer Portfolio

**MdluliDev | Build. Innovate. Develop.**

A personal software developer portfolio built with **React, TypeScript, Vite, Tailwind CSS, and Lucide React**. This project showcases my professional profile, technical skills, education, development journey, and software projects.

🌐 **Live Portfolio:** [Visit My Portfolio](https://thubelihle-cyprian-mdluli---developer-portfolio.pages.dev/)

💻 **GitHub Repository:** [View Source Code](https://github.com/thubelihle-dev/thubelihle-cyprian-mdluli---developer-portfolio)

---

## Table of Contents

- [About the Project](#about-the-project)
- [Technology Stack](#technology-stack)
- [Architecture Overview](#architecture-overview)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Customizing Your Content](#customizing-your-content)
- [Testing and Production Build](#testing-and-production-build)
- [Deployment](#deployment)
- [Developer](#developer)

---

## About the Project

This portfolio represents my journey into software development and my commitment to building practical, modern, and user-friendly digital solutions.

It serves as my professional online presence, providing visitors with information about my background, skills, education, projects, and development journey.

The website is designed to be responsive, accessible, maintainable, and suitable for continuous development.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface development |
| TypeScript | Type safety and maintainable code |
| Vite | Development server and build tooling |
| Tailwind CSS | Responsive styling |
| Lucide React | Interface icons |
| Bun | Package management and development scripts |
| Git | Version control |
| GitHub | Source code hosting |
| Cloudflare Pages | Website hosting and deployment |

---

## Architecture Overview

The project follows a modular, static-first architecture designed to support maintainability and future expansion.

### 1. Editable Data Separation

Personal details, projects, skills, education, certificates, and journey milestones are maintained in typed TypeScript modules under `src/data/`.

This separates portfolio content from the user interface and makes future updates easier.

### 2. Modular Components and Sections

The application is organized into reusable components and dedicated sections.

- `src/components/` — Navigation, footer, theme toggle, image handling, and modals.
- `src/sections/` — Hero, About, Skills, Projects, Education, Journey, Services, and Contact.
- `src/pages/` — Project detail and not-found pages.

### 3. Utility Functions

Reusable logic is separated into utility modules under `src/utils/`.

These include project filtering, skill filtering, contact validation, email link generation, and routing-related functionality.

Unit tests are maintained alongside relevant utilities.

### 4. Static-First Architecture

The portfolio is deployed as a static website.

It does not require a private backend, database, or paid API service for its core portfolio functionality.

Hash-based navigation supports section links and project detail routes.

---

## Project Structure

```text
├── public/
│   ├── documents/                   # CV documents
│   ├── images/                      # Profile and other public images
│   ├── favicon.ico                  # Browser favicon
│   └── favicon.svg                 # Vector favicon
├── src/
│   ├── assets/images/               # Project showcase visuals
│   ├── components/                  # Reusable UI components
│   ├── data/                        # Editable portfolio content
│   ├── hooks/                       # Custom React hooks
│   ├── pages/                       # Application pages
│   ├── sections/                    # Main portfolio sections
│   ├── types/                       # TypeScript interfaces
│   ├── utils/                       # Utility functions and tests
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                       # HTML entry point and metadata
├── package.json
├── bun.lock
├── tsconfig.json
├── vite.config.ts
└── README.md
```

*Note: This is a structural overview. The actual repository may contain additional configuration files and assets.*

---

## Getting Started

### Prerequisites

Install the following tools:

- [Bun](https://bun.sh/) — JavaScript runtime and package manager.
- [Visual Studio Code](https://code.visualstudio.com/) — Code editor.
- [Git](https://git-scm.com/) — Version control.

### 1. Clone the Repository

```bash
git clone https://github.com/thubelihle-dev/thubelihle-cyprian-mdluli---developer-portfolio.git
```

### 2. Open the Project Folder

```bash
cd thubelihle-cyprian-mdluli---developer-portfolio
```

Open the folder in Visual Studio Code.

### 3. Install Dependencies

```bash
bun install
```

### 4. Start the Development Server

```bash
bun run dev
```

Open the local development address displayed in your terminal.

### 5. Create a Production Build

```bash
bun run build
```

Vite generates the production-ready website files inside the `dist/` directory.

---

## Customizing Your Content

### 1. Profile Photograph

Place your profile photograph inside `public/images/`.

Update the corresponding image reference in the relevant portfolio data file.

### 2. Curriculum Vitae

Place your CV PDF inside `public/documents/`.

Update the CV file reference in `src/data/profile.ts` to match the actual filename.

### 3. Personal and Social Links

Open `src/data/profile.ts` to update your contact details and social links.

Only publish contact information and links that you intend to make publicly accessible.

### 4. Projects and Screenshots

Open `src/data/projects.ts` to manage project descriptions, technologies, features, and links.

Add project screenshots to the appropriate assets directory and update the corresponding image references.

### 5. Skills, Education, and Certificates

Update the relevant data modules:

- `src/data/skills.ts`
- `src/data/education.ts`
- `src/data/journey.ts`

Keep qualifications, certificates, and project claims accurate and verifiable.

---

## Testing and Production Build

Before publishing changes, run the available project checks.

### TypeScript Check

```bash
bun run lint
```

### Production Build

```bash
bun run build
```

### Unit Tests

If the project's test file and test dependencies are available, run:

```bash
bunx tsx --test src/utils/portfolioFilters.test.ts
```

A successful production build confirms that Vite can compile the application. It does not, by itself, guarantee that every feature works correctly.

---

## Deployment

The portfolio is hosted on **Cloudflare Pages** and connected to its GitHub repository.

### Deployment Workflow

```text
Visual Studio Code
       |
       v
      Git
       |
       v
     GitHub
       |
       v
 Cloudflare Pages
       |
       v
 Live Portfolio
```

### Automatic Deployment

The production deployment is connected to the `main` branch.

When changes are committed and pushed to GitHub:

1. GitHub receives the updated source code.
2. Cloudflare Pages detects the new commit.
3. Cloudflare runs the configured build command.
4. Vite generates the production files in `dist/`.
5. Cloudflare publishes the updated website.

### Current Deployment Configuration

| Setting | Value |
|---|---|
| Hosting platform | Cloudflare Pages |
| Source control | GitHub |
| Production branch | `main` |
| Framework preset | Vite |
| Build command | `bun run build` |
| Build output directory | `dist` |
| Package manager | Bun |

**Live Website:** [Open MdluliDev Portfolio](https://thubelihle-cyprian-mdluli---developer-portfolio.pages.dev/)

The custom domain `mdlulidev.com` is planned for a future configuration and will be added here once it has been registered and connected successfully.

---

## Future Development Goals

- Continue improving the portfolio's user experience.
- Expand the project showcase as new applications are developed.
- Improve accessibility and performance.
- Strengthen testing and code quality.
- Establish a professional developer brand under MdluliDev.
- Connect a custom domain when registration and DNS configuration are complete.

---

## Developer

**Thubelihle Cyprian Mdluli (TCM)**

Aspiring Software Developer

**Developer Brand:** MdluliDev

**GitHub:** [@thubelihle-dev](https://github.com/thubelihle-dev)

**Portfolio:** [Visit Website](https://thubelihle-cyprian-mdluli---developer-portfolio.pages.dev/)

---

## License

This is a personal portfolio project. All rights reserved unless otherwise stated.

The project is intended to showcase my development work, skills, and professional growth.