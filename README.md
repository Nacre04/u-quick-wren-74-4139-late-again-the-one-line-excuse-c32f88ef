# Late Again: The One-Line Excuse-Off

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/c/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/Nacre04/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/rank.svg)](https://make.fun/c/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/Nacre04/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/reward.svg)](https://make.fun/c/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

A small Node 22 (stdlib only) program that writes one line — the funniest single
excuse someone could give for arriving late — to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

## The entry

> I got stuck behind a funeral procession for a man I didn't know, and out of respect I couldn't overtake him.

108 characters, one sentence, one line, no trailing newline.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## How it works

`main.ts` holds the entry as a constant, checks the gate itself (1–140
characters, single line, not only whitespace, valid UTF-8), writes it exactly —
no trailing newline — then reads the file back and verifies it byte-for-byte
before exiting.
