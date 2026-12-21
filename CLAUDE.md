# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Parpanet Playground: a copy of Parpanet, a Finnish friend group's page of links, games and local info, that friends edit freely. Next.js 16 app router, React 19, Tailwind 4. The people editing may be new to coding, so explain changes simply. `README.md` is their guide in Finnish; update it if you change something it describes.

## Commands

```
npm install
npm run dev
npm run build
npx tsc --noEmit
npx eslint <changed files>
```

There are no tests and no environment variables. On Windows, `test-site.cmd` runs the dev server on port 4318.

`npx eslint .` already reports errors in older files (mostly `react-hooks/set-state-in-effect`), so lint only the files you changed.

## Working with others

- Pushing to `main` puts the change live on https://parpanet.vercel.app in about a minute. There are no pull requests or reviews, so run `npm run build` before pushing. If the build fails, the last working version stays online.
- Several people push to `main`. Pull first, and never force-push (it is blocked).
- The repo is public: no passwords, API keys, or personal details.
- Don't remove other people's things unless asked.

## Architecture

- **Everything except `/parpagames/` is under `/parpanet/`.** `app/parpanet/` has the pages and shares one layout with the navbar. `/` redirects there (`next.config.ts`).
- **Content is in `data/`.** `sites.ts` (all links, games and featured picks), `news.ts` and `consoleTools.ts` are typed arrays with instructions at the top of each file.
- **`app/parpanet/page.tsx`** is the whole home page. A new tag needs a field in `Site` (`data/sites.ts`) and an entry in `TAGS` here, which drives both the card labels and the search filters. Favorites are stored by URL in localStorage.
- **Live data:** trains and auroras go through `app/parpanet/api/`, which calls Digitraffic and NOAA from the server. Weather comes straight from Open-Meteo in the browser.
- **ParpaGames** (`/parpagames/`, and the row at the top of the home page) shows the "ParpaGames" category of `data/sites.ts`. Games there can have a cover: a 640x360 `image` in `public/parpanet/games/`.
- **HTML games** are standalone files in `public/parpanet/`, linked from `data/sites.ts` as `/parpanet/Name.html`.
- **There is no database.** ParpaSpots, the map, exists only on parpa.tech, and `/parpanet/map/` redirects there.

`trailingSlash` is on, so internal links and API calls need the full path with the slash, such as `/parpanet/api/junat/?station=RKL`.
