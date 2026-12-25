# Fair Chores

A private, mobile-friendly household chore planner for 2–4 people.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then save.
6. Open the published URL shown in the Pages settings once deployment finishes.

No installation or build step is needed.

## Use locally

Open `index.html` in your browser. Enter names and chores, then pass the device around for private rankings. The app assigns chores and shows the picking order. **New week** keeps the rankings for review and reshuffles the numbers.

Household data is saved in the browser on the current device. Anyone with access to browser storage can inspect it.

## Method

The app uses the picking sequences and worst-case additive-effort bounds from Lin, Sun and Wu, [Optimal Picking Sequences for Chores](https://arxiv.org/abs/2612.41215), preprint.
