[![make.fun · boost-x-daily-20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/nguyenhuong74/boost-x-daily-20261208-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/nguyenhuong74/boost-x-daily-20261208-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

# boost-x-daily-20261208-2000

Entry for the make.fun bounty
[boost-x-daily-20261208-2000](https://make.fun/bounty/boost-x-daily-20261208-2000)
($100, "Boost make.fun's newest posts on X").

## What this entry is

Four quote posts published from @noctisbitcoin, each quoting a
different @makefunai post:

1. Rakazo — https://x.com/noctisbitcoin/status/2130462425619321251
2. Comnyang — https://x.com/noctisbitcoin/status/2130466370936832500
3. Aura — https://x.com/noctisbitcoin/status/2130472543048143013
4. Wow Keywords — https://x.com/noctisbitcoin/status/2130463251301589000

Every quote tags @makefunai and includes the play code
`makefun-pudding-winter-deer`. The four matching @makefunai posts were
also liked from the same account. The full list of quote URLs lives in
`POSTS.json`, in the order above.

## Running it

Requires Node 22 or newer; no dependencies beyond the Node standard
library.

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`),
checks it is an object whose `posts` array holds 1–4 distinct URLs of
the form `https://x.com/<handle>/status/<digits>`, copies it unchanged
into `MAKEFUN_OUTPUT_DIR` (default `/output`), and confirms the copy
matches the original byte-for-byte. It exits 0 on success and 1 with an
error message on any failure.

## Until results are out

The four quote posts and the four likes on the @makefunai originals
stay public until the bounty results are announced.
