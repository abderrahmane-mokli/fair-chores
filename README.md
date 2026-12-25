# Fair Chores 🧹

Fair Chores helps 2 to 4 people share chores without arguing so much.

**Try it:** https://abderrahmane-mokli.github.io/fair-chores/

## How it works

1. Type everyone's names.
2. List the chores (up to 30).
3. Each person secretly puts the chores in order, from "yuck, the worst!" to "that's okay".
4. The app gives everyone a random number.
5. People "take turns" picking chores. The app does this for you, and on each turn you get the chore you dislike **least** out of what's left.

## Why is the turn order strange?

If you just go 1, 2, 1, 2, someone can end up with a much worse pile. So the app uses a special order that comes from a math research paper.

## How fair is it?

Imagine **you** cut all the chores into piles, one per person, as evenly as you can. The biggest pile is your "fair share".

Even in the unluckiest case, your chores won't be harder than:

| People | At most |
|---|---|
| 2 | about 1.33 fair shares |
| 3 | 1.4 fair shares |
| 4 | about 1.44 fair shares |

This assumes everyone should do an equal share, and that chore effort adds up. It doesn't promise that everyone will *feel* happy.

## Where is my data?

It's saved in your browser, on your device. Other people using the same device may be able to see it.

## Run it on your computer

Download `index.html` and open it in your web browser.

## The math

Zehan Lin, Ankang Sun and Xiaowei Wu, [Optimal Picking Sequences for Chores](https://arxiv.org/abs/2612.41215). It is a preprint, which means other experts may not have checked it yet.
