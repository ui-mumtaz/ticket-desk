# Ticket Desk

The practice app of the video **"Angular Interview Questions 2027: 60 Answers Live in the Code"** by [AI Learning Stack](https://www.youtube.com/@AILearningStack). One small Angular 22 page for each question: click, look, and explain what you see.

**Online demo:** https://ui-mumtaz.github.io/ticket-desk/

All data is invented, and the delays of the API are artificial.

## Start it

```
npm install
npm start        # builds the app and opens the server on http://localhost:4200
```

The start page has a list of all questions. To change the code and see it immediately, use two terminals:

```
npm run api      # the invented API on port 4200
npm run dev      # the app on http://localhost:4201
```

Other commands:

```
npm test         # the tests of question 47
npm run borders  # checks the borders between core, shared and features (question 4)
npm run demo     # builds the online demo into site/
```

## Where is what?

| Folder | Content |
|---|---|
| `src/app/q/` | One file for each question (`q01.ts` to `q48.ts`) and for each problem (`s1.ts` to `s10.ts`) |
| `src/app/core/` | Interceptors, guards, login, error handling, preloading |
| `src/app/features/tickets/`, `src/app/shared/` | The ticket code, and small parts without business words |
| `src/app/tickets.spec.ts` | Tests for a service and a component |
| `api/` | The invented API |
| `checks/` | Small projects that need their own build, see [checks/README.md](checks/README.md) |

## The online demo

GitHub Pages has no server. In the demo, a service worker (`demo/worker.js`) gives the same answers as `api/server.mjs`, so you see the requests in the network panel as usual. It needs a browser that allows service workers.

## Thank you

The list of questions comes from a PDF by Rahul Kadam. The answers, the app and the code are our own.

Tested with Angular 22.3 in December 2026. Versions can change, so check [angular.dev](https://angular.dev) before your interview.
