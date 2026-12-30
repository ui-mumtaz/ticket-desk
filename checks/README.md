# Small projects

Run `npm install` in the main folder first. Then go into a folder and run the command.

| Folder | Shows | Command |
|---|---|---|
| `import` | Q1: a pipe without its import, the build stops | `npx ng build` |
| `typo` | Q3: a wrong name in a template, the build stops | `npx ng build` |
| `colspan` | Q11: property binding to an attribute, the build stops | `npx ng build` |
| `early` | Q12: a required input is read too early, the build stops | `npx ng build` |
| `borders` | Q4: `shared` imports a feature | in the main folder: `node check-borders.mjs checks/borders` |
| `ssr` | Q49: prerendering, server and browser rendering | `npx ng build`, then `node dist/ssr/server/server.mjs` (port 5231, pages `/help`, `/ticket`, `/admin`) |
| `old` | Q50: update old code with the tools of Angular | see below |
| `lazy-bad`, `lazy-good` | Problem 7: one import line makes a lazy page part of the first download | `npx ng build` in both, compare the sizes |

In `old`, run these one after the other and look at `src/old-list.ts` after each one:

```
npx ng generate @angular/core:control-flow
npx ng generate @angular/core:inject
npx ng generate @angular/core:signal-input-migration
```
