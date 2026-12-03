# Tiny spreadsheet evaluator — make.fun contest entry

Implements `generator/subject/SPEC.md` from the kit exactly: the 17 functions
(IF, SUM, AVERAGE, MIN, MAX, COUNT, VLOOKUP, INDEX, MATCH, CONCAT, LEFT,
RIGHT, LEN, DATE, YEAR, MONTH, DAY), kit coercions (text→number with `%`,
booleans, blanks, numbers as 15-digit text, case-folded comparisons ordered
number < text < boolean), kit errors (`#DIV/0! #VALUE! #REF! #NAME? #N/A
#NUM!`, first error met propagates, `#CIRC!` for cells on a reference cycle),
and Excel serial dates (proleptic Gregorian, serial 61 = 1900-03-01).

## Contract

- Input: `<MAKEFUN_INPUT_DIR>/<id>/workbook.txt` (default `/input`), one cell
  per line as `REF<TAB>content`; content starting with `=` is a formula.
- Output: `<MAKEFUN_OUTPUT_DIR>/<id>/values.txt` (default `/output`), one
  `REF<TAB>value` line per formula cell: number via JS `String(x)`, text as a
  JSON string, `TRUE`/`FALSE`, or an error code. A blank formula result is `0`.
- Node 22, plain JavaScript syntax in a `.ts` file (type-stripping safe),
  stdlib only (`node:fs`, `node:path`). Deterministic: two runs are
  byte-identical (no clock, no randomness).

## Files

- `main.ts` — the entry (golfed + esbuild-minified), **7,644 bytes**
  (7,651 by the kit's code-size v1 accounting).
- `main.readable.ts` — the same evaluator in readable form (19,805 bytes).
- `tests/fuzz-kit.mjs` — differential fuzz vs the kit's `sheet.mjs`:
  generates workbooks covering all 17 functions, coercion edges, errors and
  cycles, and compares every formula cell byte-for-byte.
  `node tests/fuzz-kit.mjs main.ts [seedStart] [perSeed] [seeds]`
- `tests/cycles.mjs` — targeted edge cases vs `sheet.mjs`: cycle shapes
  (including SCCs that naive DFS marking misses), date boundaries, lookup
  types, coercion and precedence edges. `node tests/cycles.mjs main.ts`

## Validation (2026-12-03)

- `grade-local` (kit harness, `--driver process`): **score 1,000,000** —
  all 10 practice instances at 1000/1000, 801/801 key cells, 0.5–0.6 s of the
  60 s budget, L1 regrade reproduced byte for byte.
- House baseline `plain-eval` on the same practice set: **300,000**
  (i001–i003 only) — this entry beats it on every instance.
- Differential fuzz vs `sheet.mjs`: 3,840 generated workbooks identical
  across the readable, golfed and minified builds; targeted edge suite green.

## Notes

- Cycle detection marks exactly the cells on a reference cycle (reachability
  from each formula cell over the static reference graph, ranges included,
  untaken IF branches included), matching the reference's SCC semantics.
- Reference arguments (SUM/COUNT/CONCAT ranges, VLOOKUP/INDEX/MATCH tables)
  read cells row-major; any other argument is read as a value. A range in a
  value position is `#VALUE!`.
- `+x` is the identity (no coercion), per spec; `-x` coerces and maps -0 to 0.
- Unknown function names and bare words are `#NAME?` without evaluating
  arguments; wrong argument counts are `#VALUE!` (aggregates accept any
  count, including zero).
