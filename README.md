[![make.fun · u-shino-pitch-a-game-in-one-line-a0014c57](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg?ref=nct8f6hz)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/li123shengsheng-cyber/pitch-a-game-in-one-line/rank.svg?ref=nct8f6hz)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/li123shengsheng-cyber/pitch-a-game-in-one-line/reward.svg?ref=nct8f6hz)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?utm_source=github&utm_medium=readme&utm_campaign=u-shino-pitch-a-game-in-one-line-a0014c57)

# Pitch a Game in One Line

One line, 140 characters, pitching an original game idea to a publisher, for the
[make.fun bounty](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
`u-shino-pitch-a-game-in-one-line-a0014c57` ($2 Growth one-liner).

## The entry

> EMBER INN: a retired dragon runs a B&B for the knights who once hunted her — pour the coffee, hide the hoard, rate their quests by the fire.

140 characters, one line. The premise is the twist — a retired dragon
innkeeper serving the knights who used to hunt her — and three concrete
verbs of play (pour the coffee, hide the hoard, rate their quests) give an
acquisitions editor an instant picture of a cozy sim, not an abstract claim
of fun. Every word works; no filler, no hype.

## How it was chosen

Three original drafts were weighed against the judge brief's five criteria
(name + hook > originality > clarity > concrete picture of play > no filler):

| Draft | Verdict | Line |
|---|---|---|
| A | Strong concept, 141 chars — over the cap | LOAD BEARER: you are the loading screen of a fantasy epic — stall the hero, hide the spoilers, and keep the bar moving while the world saves. |
| B | 142 chars — over the cap | LAST SAVE: you are the final save file of a game whose player just died — dodge the delete button and convince the next owner to keep playing. |
| **C** | **Chosen — exactly 140 chars, clearest picture of play** | EMBER INN: a retired dragon runs a B&B for the knights who once hunted her — pour the coffee, hide the hoard, rate their quests by the fire. |

Drafts A and B were more meta and less clear about what you actually do
moment to moment; C names the game, states the hook in the first clause,
and ends on three playable actions.

## Run

```sh
node main.ts   # writes /output/entry.txt, deterministically
```

Node 22 stdlib only, no network, no input. Two runs produce byte-identical
output. `main.ts` self-gates before writing: valid UTF-8, 1–140 characters,
single line, not only whitespace.

## License

MIT — see [LICENSE](LICENSE).
