# Repository guidance

## Build, test, and lint

Run commands from the repository root. Use Node.js 22 with npm (`npm ci`) or Bun (`bun install`).

- Development server: `npm run dev` (Vite on port 3000; `bun run dev` also works).
- Production build: `npm run build`.
- TypeScript check: `npm run lint` (`tsc --noEmit`).
- Full test suite: `node --import tsx --test tests/*.test.ts`.
- Single test file: `node --import tsx --test tests/movement.test.ts` (replace the filename as needed).

Tests use Node's built-in test runner and `tsx`; there is no separate test script in `package.json`.

## Architecture

- This is a React + TypeScript + Vite web app. `index.html` is the Vite entry point; `src/main.tsx` renders the game.
- `src/App.tsx` coordinates the main classroom and yard game state, while `src/components/` contains the game views, dialogs, and alternate games. Reusable game rules and calculations belong in `src/utils/`; catalogues and authored game content belong in `src/data/`.
- Vite uses a relative asset base for deployment and offline builds. Its project plugin in `vite.config.ts` creates the build-time asset manifest and development endpoints used by customization and offline HTML export. `scripts/generate_offline_html.cjs` generates the standalone HTML; `src/utils/offlineAssets.ts` embeds remote assets when exporting.
- Customizations persist in the browser through `src/utils/persistentStorage.ts` (IndexedDB with localStorage fallback). Built-in project media lives under `public/`; offline exports can carry preloaded state independently from browser storage.

## Repository-specific conventions

- User-facing copy and content are Vietnamese. Keep existing IDs stable and lowercase; IDs connect data catalogues, media filenames, voice prompt IDs, and tests. When adding or changing assets or voice prompts, update every corresponding catalogue and any contract tests.
- Keep domain rules in the existing data/utility modules rather than duplicating them in React components. Tests directly import these modules with `tsx`.
- Classroom trash batches have a category contract: 3 recyclable and 2 organic items, drawn from separate cycles without repeating an item in a batch. Yard selection uses its separate pool and selection behavior; preserve that distinction when changing trash-cycle logic.
- Costume IDs identify action/frame groups as well as assets. Use the existing mappings and fallback rules in `src/data/mascotCostumes.ts` when changing mascot animation or adding costume media.
- Keep offline and local customization paths functional; uploaded customizations are stored in the browser, not a remote service.
