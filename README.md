# Fair Chores

A responsive, local-only chore planner for 2–4 people. The TypeScript app uses Vite and stores household data in the browser.

## Install and run

Use Node.js 22.18 or later.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Enter names and one chore per line, repeating lines for recurring chores. Pass the device to each person to rank chores from most to least disliked. Results show assignments and the picking order. New week retains rankings for review and reshuffles numbers. Editing names clears rankings and numbers. Editing chores resets rankings.

Anyone using the device may be able to view saved rankings in browser storage.

## Test and build

```sh
npm test
npm run build
npm run preview
```

The build produces `dist/` for hosting and `docs/index.html` as a standalone copy. Allocation lives in `src/allocation.ts`. Tests cover the supplied sequences, complete assignment, name validation and randomized integer-cost fairness checks using brute-force fair shares.

## Deploy to GitHub Pages

1. Push this repository to GitHub with the workflow in `.github/workflows/pages.yml`.
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. If Pages previously used a branch or folder, change this setting once.
3. Push to `main` or run **Deploy Fair Chores** from the Actions tab. The workflow tests, builds and deploys `dist/`.
4. Open the URL shown in the deployment or Pages settings. The relative Vite base supports repository subpaths and custom domains.

The repository must have Pages and Actions available. The deployment uses the same Pages URL for the same repository once the new workflow finishes.

## Fairness

The allocator repeats the supplied block, takes the first *m* digits, reverses them and gives each picker their least disliked remaining chore. Indices distinguish repeated chore names.

The worst-case bounds are 4/3, 7/5 and 49/34 for two, three and four people. Each compares a person’s assigned effort with their own smallest possible heaviest pile when all chores are divided into equally responsible shares. This assumes additive effort. Rankings alone cannot measure effort, and people may feel differently about the result.

Source — Lin, Sun, Wu, [Optimal Picking Sequences for Chores](https://arxiv.org/abs/2612.41215), preprint.
