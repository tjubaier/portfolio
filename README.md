# Tasnim Jubaier · Portfolio

A recruiter-focused portfolio covering software engineering, AI code evaluation, competitive programming, and mathematics.

## Run locally

```bash
npm ci
HOST=127.0.0.1 PORT=3030 BROWSER=none npm start
```

Open [http://127.0.0.1:3030](http://127.0.0.1:3030).

```bash
CI=true npm run build
CI=true npm test -- --watch=false
```

## Routes

| Route | Content |
| --- | --- |
| `/` | Landing page and selected work |
| `/experience` | Employment, dates, contributions, and an illustrative code review |
| `/projects` | Selected project collection |
| `/projects/:slug` | Project case study |
| `/achievements` | Interactive horizontal achievement timeline, list view, and online judges |
| `/about` | Background, education, and skills |
| `/contact` | Role interests and contact information |

Project content lives in `src/data/projects.js`. The achievement timeline uses original SVG illustrations and a curved, selectable rail. Vertical page scrolling advances the rail while the featured card stays in view. Visitors can also navigate with the arrow controls, keyboard, horizontal scrolling, or touch swipes. It automatically uses the list view when reduced motion is enabled. Visitors can also select the list view manually.

The [Flowing Timeline preview](https://flowingtimeline.framer.website/) informed the rail and featured-card interaction. The React implementation and illustrations are original.

The Vercel configuration supports client-side route refreshes. Deployment and external profile updates require separate approval.
