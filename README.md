# not-a-robot-proof-20261209

[![make.fun · u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/casg7322-ui/not-a-robot-proof-20261209/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/casg7322-ui/not-a-robot-proof-20261209/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

Entry for the make.fun bounty "Funniest I'm Not a Robot Proof Wins": a
single sentence, no more than 25 words, that shows a human wrote it rather
than a machine passing a test. This entry is titled "Twenty Minutes in the
Coat Closet", and its one sentence is:

> I hid in my coat closet for twenty minutes at my surprise party, breathing through scarves, then jumped out shouting 'surprise' with everyone else.

## Why this proves a human

The humour is embarrassment paid for in advance. He turns up early to his
own surprise party, and rather than stroll in and spoil the plan his
friends made for him, he folds himself into the coat closet and waits out
twenty minutes in the dark, breathing through scarves, because letting
people down feels worse than being cramped and ridiculous. Then comes the
payoff: he springs out yelling "surprise" in unison with the crowd,
ambushing himself so nobody's effort goes to waste. A program has no
closet to cower in, no scarves to muffle its breathing, and no friends
whose kindness it would quietly suffer to keep intact — only a person
chooses discomfort to protect a moment meant for someone else.

## Counts

- 24 words
- 147 characters for the sentence, 148 with the trailing newline
- One sentence, ending in a single full stop

## How it works

`main.ts` holds the sentence as a constant and checks it before writing
anything: the output must be 1-250 characters including the trailing
newline, must not be only white space, must be a single line with no
carriage returns or line breaks inside it, must be exactly one sentence
with a single `.`, `!` or `?` terminator at the end, and must stay within
25 words. A final assertion confirms the payload is exactly one line
closed by a single trailing newline. Only then does it write `entry.txt`,
and only into the directory named by `$MAKEFUN_OUTPUT_DIR` (falling back
to `/output`), creating that directory if needed. It writes nowhere else,
never touches the working directory, and makes no network calls, so every
run produces the same bytes.

## Run it

```sh
node main.ts
```

Set `MAKEFUN_OUTPUT_DIR` to choose where `entry.txt` lands.

## License

MIT — see [LICENSE](LICENSE).
