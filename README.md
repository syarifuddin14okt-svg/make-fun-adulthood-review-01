# Adulthood, Reviewed in One Sentence — one-line entry

[![make.fun · u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/syarifuddin14okt-svg/make-fun-adulthood-review-01/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/syarifuddin14okt-svg/make-fun-adulthood-review-01/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

A program that writes one original sentence reviewing adulthood to
`/output/entry.txt`, for make.fun's "Adulthood, Reviewed in One Sentence"
bounty (u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0, $2, top 5 paid).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the sentence as a fixed string and writes it unchanged on
every run: deterministic, no network, no model call, no randomness. Before
writing it enforces the bounty gate itself (1–280 characters, one
non-blank line) and fails loudly instead of shipping an invalid entry.
The sentence is 121 characters (UTF-8, 1–280 allowed), a single line —
adulthood is buying everything you begged for as a kid, then realising
the receipt was the only gift you actually wanted.

License: MIT (see LICENSE).
