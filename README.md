# One Line, No Mercy: Roast Your Codebase

## The entry

> The 400-line function takes fourteen arguments, returns nothing useful, and still introduces itself as 'handleStuff' like that's a job title.

One sentence, 141 characters. The target is a specific, instantly
recognizable mess every developer has met: the giant god-function with a
vague name that does everything and explains nothing. The joke lands on the
turn — a function that "introduces itself" as if `handleStuff` were a job
title worth having.

## How to run

Requires Node 22+ (TypeScript runs natively, no build step):

```sh
node main.ts
```

This writes exactly the line above — no trailing newline, no extra
whitespace — to `/output/entry.txt`. The output path honours the
`OUTPUT_PATH` environment variable, or `MAKEFUN_OUTPUT_DIR` (the file is
written as `<dir>/entry.txt`).

A hard gate inside `main.ts` refuses to write if the line is empty, longer
than 180 characters, not a single line, or not a single sentence.
