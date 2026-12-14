# Dishant Rathi — Personal portfolio

A single-page Next.js, React and TypeScript portfolio with an editorial visual system and responsive layouts.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Personalize before publishing

Update `lib/content.ts` to maintain the contact email, project descriptions, experience and skills. Add LinkedIn and GitHub profile URLs when ready. The resume PDF is served from `public/`; replace it when updating the resume and keep its path in `lib/content.ts` in sync.

Selected work includes the resume's MoveInSync project and GSK contributions alongside personal builds. Add project URLs only after a public demo or repository exists. The linked resume is publicly downloadable and includes the contact details in the supplied PDF; confirm those details and employer information are appropriate to publish.

## Deploy

Deploy to Vercel or another Next.js host. The page uses no stock imagery or animation package. Google Fonts are requested by CSS; system font fallbacks remain available if the font service cannot load.

## Facts represented

The portfolio uses information from the supplied resume and prior profile, including GSK experience and recognition, the MoveInSync project, NIT Jaipur education, campus leadership, and sports history. Confirm wording and permission to publish employer and project details before launch.
