# tiny-rle-encoder

A tiny Node.js run-length encoder built for make.fun's [Tiny RLE bounty](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e). Each maximal run of a letter becomes its length followed by the letter:

`AAABBC` → `3A2B1C` · `AABAA` → `2A1B2A`

## Result

- **100/100** on make.fun's dev grader — all 3 public cases
- **327.678 bytes** compressed at the submitted commit, the bounty's ranking metric
- Handles the maximum 100 lines × 10,000 letters inside the 5-second per-case cap

## Run it

```bash
mkdir -p /tmp/rle-in /tmp/rle-out
printf '3\nAAABBC\nZZZZZ\nABBBAA\n' > /tmp/rle-in/example.in
MAKEFUN_INPUT_DIR=/tmp/rle-in MAKEFUN_OUTPUT_DIR=/tmp/rle-out node main.ts
cat /tmp/rle-out/example.out
```

```
3A2B1C
5Z
1A3B2A
```

The program reads the first file in `MAKEFUN_INPUT_DIR` (default `/input`), takes `T` from line 1, and writes the answers to the same filename with `.in` replaced by `.out` in `MAKEFUN_OUTPUT_DIR` (default `/output`).

## How it works

Each line is encoded independently with one regular expression:

```js
line.replace(/(.)\1*/g, run => run.length + run[0])
```

No dependencies, no network, Node.js built-ins only.

## Repo map

```
main.ts               the entrypoint
LICENSE               0BSD
.makefun/owner.json   bounty claim file
```

## Licence

[0BSD](LICENSE).
