# Nexora

Nexora is a responsive education and courses platform built to help learners discover expert-led courses in programming, design, and marketing. The interface combines course discovery, filtering and search, course details, community/about content, contact information, responsive navigation, and motion effects in a modern single-page experience.

## Live Links

- **Live deployment:** https://nexora-52j.pages.dev/
- **Repository:** https://github.com/Shahd-Al-Esami/Nexoradsfa-

The live URL is taken from the canonical URLs configured in the project. Availability can change if the deployment is removed or replaced.

## Screenshots and Visual Previews

The project already includes the following visual assets. These are used in the README as available project previews; for page-level documentation, replace them with fresh browser screenshots of the running application.

### Project social preview

![Nexora project preview](public/nexoraNet.jpeg)

### Courses hero

![Nexora courses hero](src/assets/images/herocourses.png)

### Course details and education visuals

| Course details preview | Planet visual |
| --- | --- |
| ![Course details](src/assets/images/herodetails.jpeg) | ![Planet visual](src/assets/images/planet.png) |

### Recommended screenshots to add

Capture these pages while running `npm run dev`, then place the images in `docs/screenshots/` and update this section:

1. Home page at desktop size.
2. Courses page with category and search filters active.
3. Course details page.
4. About page.
5. Contact page.
6. Mobile navigation and a mobile course list.

## Main Features

- Home page with hero content, partner logos, featured courses, categories, value proposition, and calls to action.
- Courses catalogue with category filters, search, sorting, and empty-state handling.
- Individual course details with overview, curriculum, instructor, and enrollment card.
- About page with hero, mission and vision, values, community, instructors, and final CTA sections.
- Contact page with a contact form and contact details.
- Responsive desktop/mobile navigation and footer.
- SEO metadata support, splash screen, reveal animations, counters, and GSAP-powered motion.
- Data-driven course and category content.

## Project Sections

| Area | Purpose |
| --- | --- |
| `src/pages/` | Top-level route screens: Home, Courses, Course Details, About, Contact, and Not Found |
| `src/components/layouts/` | Shared page layout, navbar, promo bar, and footer |
| `src/components/sections/` | Page-specific home, courses, course-details, about, and contact sections |
| `src/components/ui/` | Reusable cards and UI elements |
| `src/components/common/` | Shared buttons, titles, reveal effects, empty states, and decorative stars |
| `src/components/SEO/` | SEO/meta data component |
| `src/data/` | Course, category, and about-page data |
| `src/hooks/` | Shared React hooks, including scroll reveal behavior |
| `src/lib/` | GSAP and utility helpers |
| `src/icons/` | Shared icon definitions |
| `src/assets/` | Images and logos used by components |
| `public/` | Publicly served assets such as favicon and social preview |

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/courses` | Courses catalogue |
| `/courses/:id` | Course details |
| `/about` | About Nexora |
| `/contact` | Contact |
| Other routes | Redirect to the Not Found page |

## Technologies and Libraries

### Runtime

- **React 19** for component-based UI.
- **React DOM 19** for rendering React into the page.
- **React Router DOM 7** for client-side routing.
- **Tailwind CSS 4** and `@tailwindcss/vite` for utility styling and Vite integration.
- **GSAP** for advanced animation and motion.
- **Lucide React** for icon components.
- **clsx** and **tailwind-merge** for conditional/composed class-name handling.

### Build and development

- **Vite 8** for development serving and production builds.
- **@vitejs/plugin-react** for React/Fast Refresh support.
- **React Compiler tooling** (`reactCompilerPreset` and `@rolldown/plugin-babel`) for compiler integration.
- **Babel core and plugins** for JavaScript transformation.
- **Oxlint** for linting.

The project also uses Google Fonts, external course/partner/provider images, Unsplash-hosted imagery, custom CSS, and browser APIs.

## Requirements

- Node.js 18 or newer is recommended.
- npm (included with a standard Node.js installation).
- A modern browser.

Check the installed versions:

```bash
node --version
npm --version
```

## Detailed Local Setup

The following commands are provided in English as requested.

### 1. Open the project

Open a terminal, Command Prompt, or PowerShell and move to the project directory:

```bash
cd C:\webctrlA\Tasks\task6
```

If the project is in another location, replace the path above with the location of the folder containing `package.json`.

### 2. Install dependencies

```bash
npm install
```

What this does:

- Reads `package.json` and `package-lock.json`.
- Downloads the project dependencies into `node_modules/`.
- Updates or creates lock-file dependency metadata as needed.
- Does not start the application.

If installation fails:

```bash
npm cache verify
npm install
```

For a clean dependency restore, remove `node_modules/` and `package-lock.json` only if you intentionally want to regenerate the lock file, then run `npm install` again.

### 3. Start the development server

```bash
npm run dev
```

Vite will print the local URL in the terminal, commonly:

```text
http://localhost:5173/
```

- Open that URL in a browser.
- The terminal must remain open while the server runs.
- Stop the server with `Ctrl+C`.
- Vite supports hot module updates; saved source changes should appear without manually restarting in normal cases.
- If port 5173 is already in use, Vite may use another port and will print the selected URL.

For explicit host/port options:

```bash
npm run dev -- --host
npm run dev -- --port 3000
```

## Available npm Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates an optimized production build in `dist/` |
| `npm run preview` | Locally previews the production build |
| `npm run lint` | Runs Oxlint |

Examples:

```bash
npm run build
npm run preview
npm run lint
```

When using `npm run preview`, run `npm run build` first unless `dist/` already exists and is current.

## Production Build

```bash
npm run build
```

The build output is generated in `dist/`. Deploy the contents of that directory to a static host. Configure the host to route application paths such as `/courses`, `/about`, and `/contact` to `index.html` (SPA fallback) for direct route access and refreshes.

## Project Structure

```text
task6/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── layouts/
│   │   ├── sections/
│   │   ├── SEO/
│   │   └── ui/
│   ├── data/
│   ├── hooks/
│   ├── icons/
│   ├── lib/
│   └── pages/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Troubleshooting

### `npm` or `node` is not recognized

- Install Node.js.
- Close and reopen the terminal.
- Confirm `node --version` and `npm --version` work.

### Port already in use

- Stop the process using the port or start Vite on another port:

```bash
npm run dev -- --port 3000
```

### Dependencies fail to install

- Confirm internet access to npm packages.
- Run `npm cache verify`.
- Retry `npm install`.
- If a previous failed install exists, remove `node_modules/` and retry.

### Direct routes return 404 after deployment

The app uses `BrowserRouter`. Configure the hosting provider to rewrite unknown routes to `index.html`, or use an equivalent SPA fallback setting.

## License

No license file or license declaration was found in the project. Add an explicit license if this repository will be distributed or reused publicly.
