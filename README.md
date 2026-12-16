# Anzar Shah portfolio

Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000).
Use `npm run lint` and `npm run build` to check changes.

## Where to edit

| Location | Purpose |
| --- | --- |
| `app/page.tsx` | Homepage frame and section order |
| `app/_portfolio/sections/` | Hero, projects, about, experience, skills and contact |
| `app/_portfolio/mobile/` | Mobile layout and glass menu, gesture handling, gallery position and section transitions |
| `app/_data/profile.ts` | Contact address, social URLs and skills |
| `app/_data/projects.ts` | Project descriptions, technologies, capabilities and interactive examples |
| `app/projects/[slug]/` | Shared detail page, loading state, walkthrough and scoped styles |
| `app/_components/` | Shared icons, social links and technology tags |
| `app/globals.css` | Color variables, typography and reduced motion |
| `public/images/` | Project illustrations |
| `app/_portfolio/sections/anzar-laptop.webp` | About portrait |
| `app/favicon.ico` | Browser tab icon |

## Projects

Each project ID supplies the URL segment under `/projects/`. Import its SVG from `public/images/` in `app/_data/projects.ts` and set the project's `illustration` field to the imported image's `src`. The array order determines the sequence of the cards and the next-project links. Workflow records are illustrative examples.

## Interaction checks

On a phone, swipe up through Projects and Tech Stack. Each gesture should advance a single card with the section heading stationary. The gesture after the final card should reveal the next section. Swipe down to reverse, or drag sideways to change cards directly.

Open a project, try each workflow step and use All projects to return to the matching card. On desktop, check the project grid and floating navigation.

The contact form opens a draft in the visitor’s email app. The CV is served from `public/Anzar-Shah-CV.pdf`.
