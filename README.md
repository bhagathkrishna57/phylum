# Phylum

A mobile-style study app: home screen with your batch, subjects and chapters, My Batches with Paid/Free tabs, and a bottom menu for Study, Library, Batches, Test and Store.

Built with TanStack Start, TypeScript, React and Tailwind CSS.

## Open in Antigravity

1. Unzip this folder.
2. In Antigravity, choose **File → Open Folder** and pick the `phylum` folder.
3. In the Antigravity terminal, install dependencies and start the app:

```sh
bun install
bun run dev
```

The app opens at http://localhost:8080.

If you don't have Bun, install it with `curl -fsSL https://bun.sh/install | bash`, or use npm instead: `npm install` then `npm run dev`.

## Scripts

- `bun run dev` — start the dev server
- `bun run build` — production build
- `bun run test` — run the tests
- `bun run lint` — check code style

## Project layout

- `src/routes/` — one file per screen (`index.tsx` is the home screen)
- `src/components/` — shared UI, including the phone shell in `AppShell.tsx`
- `src/lib/study.ts` — the sample batches, subjects and chapters shown in the app
- `src/styles.css` — colors and theme tokens

## Notes

The batch names, subjects, chapters and counts are sample content. Swap them in `src/lib/study.ts`. The Library, Test and Store screens are placeholders.
