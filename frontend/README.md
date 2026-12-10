# SkillLink Kenya: Frontend

The web application for SkillLink Kenya, built with React, TypeScript, Vite and Tailwind CSS. It talks to the REST API in `../backend`.

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` (it sets the API address)
3. Start the API first (see `../backend/README.md`), then start the app: `npm run dev` (http://localhost:5173)

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds for production |
| `npx tsc --noEmit` | Type-checks the code |

## Environment

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Base address of the API. Default `http://localhost:4000/api` |

Vite reads this file only when it starts, so restart `npm run dev` after changing it. The backend's `FRONTEND_ORIGIN` must match the address the app runs on.

## Static assets

Place these in `public/`:

- `logo.png`: the SkillLink logo, used in the sidebar, the top navigation and the browser tab
- `hero.svg`: the landing page background

## Routes

| Path | Page | Access |
|---|---|---|
| `/` | Landing page | Public |
| `/login`, `/register` | Log in, create a Talent or Business account | Public |
| `/dashboard` | Talent dashboard | Talent |
| `/opportunities`, `/opportunities/:id`, `/opportunities/:id/apply` | Browse, details and apply | Talent |
| `/applications` | My applications | Talent |
| `/projects`, `/projects/:id` | Projects, with the stepper and feedback | Talent |
| `/profile` | Profile, skills, education, portfolio and reviews | Talent |
| `/business` | Business dashboard | Business |
| `/business/opportunities/new` | Create an opportunity | Business |
| `/business/opportunities/:id/applicants` | Ranked applicants and decisions | Business |
| `/business/projects`, `/business/projects/:id` | Projects, with the stepper and feedback | Business |
| `/business/reports` | Hiring report | Business |
| `/business/profile` | Business profile, verification and reviews | Business |
| `/notifications` | Notifications | Talent and Business |
| `/admin` | Administrator dashboard and date-range report | Administrator |
| `/admin/users`, `/admin/verification`, `/admin/opportunities` | Users, verification queue, moderation | Administrator |
| `/admin/skills`, `/admin/analytics`, `/admin/audit` | Skills catalogue, analytics, audit log | Administrator |

Route guards redirect users to the right area for their role. They only guide navigation. The API enforces access.

## Project structure

```
src/
  components/   Shared UI: Sidebar, TopNav, Logo, Icon, cards, forms, badges, panels
  pages/        One file per route
  lib/          API client (api.ts), session helpers (auth.ts) and API-to-UI mappers and types
  utils/        Shared form validation helpers
  data/         The Opportunity type used by the cards
```

## Design system

- Font: Inter
- Colours (defined as Tailwind tokens in `tailwind.config.js`): coral `#FF6B4A` for actions, dark slate `#2D3142` for navigation, deep slate `#1E2130`, surface `#F7F7F9`, border `#E4E4E9`, plus success, warning, error and info colours
- Spacing on an 8px grid, 16px card radius, soft layered shadows
- Reusable `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.field` and `.field-label` classes in `src/index.css`

## Notes

- Client-side validation gives quick feedback. The API validates every request again.
- The login token is kept in `localStorage`. It is simple, but a script injected into the page could read it, so HttpOnly cookies with refresh tokens are the stronger option for production.
- Use one login per browser profile when testing several roles. The session is shared between tabs, so use a private window or another browser for a second role.
- Logo and hero images are served from `public/`.