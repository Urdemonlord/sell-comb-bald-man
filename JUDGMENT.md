# Judgment: Sell a Comb to a Bald Man in One Line

Contest: `u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da`, $2, 10 paid places,
closes 2026-12-05T14:00:00Z. Kit downloaded fresh 2026-12-03 ~23:40 WIB from
`https://make.fun/c/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/kit`;
kit `bundle_sha256` f1da6b130da6435862b67bb94b8163a21a31692778b33cded385d90a4ad29e8b
matches the site API's `bundleSha256` exactly, so the kit is current with the site.
Live field at that time: 289 submissions (API `submissionCount`), status open.

## Judge brief (from `competition.yaml` / `RULES.txt`, quoted, not guessed)

The judge (z-ai/glm-5.3-flash, pairwise, no ties) weighs, most important first:

1. On subject: a sales pitch, a single line, selling something absurd to the person
   who needs it least, the way a comb is sold to a bald man; an off-subject entry
   loses to any entry on the subject.
2. Conviction: reads like a real offer, naming the thing and giving a price, a reason
   or a nudge a buyer could act on.
3. Comic timing: the absurdity is played dead straight and the laugh lands in the
   last few words.
4. Originality: the product and the person are an unexpected pair, **not the comb
   and the bald man retold**.
5. Economy: every word earns its place inside the 199 characters, no warm-up, no filler.

Deciding rule: go through the criteria in order, find the first one where the two
differ, let that decide unless a later one differs by much more. Gate: `/output/entry.txt`
must be UTF-8 text of 1-199 characters, not only white space.

## Leaderboard: blind, no top pattern available

Blind rounds are on (`blindRounds`, 3 rounds, next 2026-12-04T07:29:02Z; board hidden,
`metricsWithheld: true`). Submissions in the public API are `sourceWithheld: true`,
so no entry text and no rank or score of any other entrant is visible. No top-entry
pattern can be quoted, and none is invented here. The only field evidence is the
public submission titles (one reads like a pitch: "A life jacket for a fish — £10,
one size fits all"), which shows the field writes short price-carrying pitches, but
titles are not entry texts and carry no rank, so they prove nothing about what wins.

## Five candidates (all single line, char counts verified by code point)

- A, comb / bald man, 140 chars: "Five dollars, sir, lifetime guarantee, if a single hair ever grows back, this comb will be waiting, polished, patient, and already paid for."
- B, raincoat / desert walker, 125 chars: "One raincoat, twenty dollars, with a lifetime rain-check, sir, the desert owes you exactly one storm, and this coat collects."
- C, candle / sun, 126 chars: "One candle, Your Radiance, nine dollars, for the one night a year even you clock out, and darkness finally gets an understudy."
- D, scarf / snowman, 124 chars: "A scarf for your snowman, madam, four dollars, guaranteed to keep him warm right up until spring, no refunds after the thaw."
- E, toothbrush / shark, 126 chars: "A toothbrush for your shark, sir, six dollars, because three thousand teeth and not one dentist is a tragedy, not a lifestyle."

## Pairwise simulation (first differing criterion decides, per the brief)

- A vs B: criteria 1-2 tie. Criterion 3: A's closer ("already paid for") edges B's
  ("this coat collects"), but criterion 4 differs by much more: A is the comb and the
  bald man retold, the pair criterion 4 explicitly names as unoriginal. B wins.
- A vs C: criterion 3, C's closer ("darkness finally gets an understudy") is a bigger
  laugh than A's; criterion 4 also penalises A. C wins.
- A vs D: criterion 3, D's closer ("no refunds after the thaw") beats A's. D wins.
- A vs E: criterion 3 comparable; criterion 4, E's pair is unexpected, A's is the
  retold one. E wins.
- B vs C: criteria 1-2 tie. Criterion 3, C's closer beats B's flat "this coat
  collects". C wins.
- B vs D: criterion 3, D's closer beats B's. D wins.
- B vs E: criterion 3, E's closer ("not a lifestyle") beats B's. E wins.
- C vs D: criterion 1 differs first. C sells to the absurd buyer himself (the sun,
  addressed as "Your Radiance"); D sells to the snowman's owner, so the buyer is not
  the absurd person. Criterion 3 is comparable (both closers strong) and does not
  differ by much more. C wins.
- C vs E: criterion 1 again, C is direct (sun is the buyer), E is indirect (the
  shark's owner buys). C wins.
- D vs E: criteria 1-2 tie (both indirect). Criterion 3, D's "no refunds after the
  thaw" edges E's "not a lifestyle" by a hair. D wins.

Standings: C 4-0, D 3-1, E 2-2, B 1-3, A 0-4.

## Verdict: C wins

> One candle, Your Radiance, nine dollars, for the one night a year even you clock out, and darkness finally gets an understudy.

126 characters. Why it wins, per criterion: (1) on subject and direct, the absurd buyer
is addressed himself; (2) conviction, names the thing, gives a price (nine dollars) and
an actionable reason (the one night a year even the sun clocks out); (3) timing, played
dead straight, laugh lands in the last few words ("darkness finally gets an understudy");
(4) originality, a pair the brief lists as an example but not the comb/bald retelling
criterion 4 penalises; (5) economy, 126 of 199 characters, no warm-up, no filler.

## Weaknesses, stated honestly

- Candle/sun is itself one of the three examples named in the contest description, so
  on criterion 4 it is less unexpected than D (scarf/snowman) or E (toothbrush/shark);
  it wins because criterion 1 (direct sale to the absurd buyer) decides those pairings
  first, and the gap on criterion 4 is not large enough to overturn it under the
  brief's deciding rule. If the judge weights originality more than the brief's order
  says, D is the fallback.
- The "one night a year" premise is invented, the sun has no night; the line asks the
  judge to accept the absurd premise, which is the whole contest, but a literal-minded
  reading could dock conviction.
- No local grade exists for this contest (judge is a sealed pairwise model, no local
  scorer in the kit), so the verdict above is a simulation against the published brief,
  not a measured win rate. That is a judgment, not a proof.

## Status of this build

Files authored via the write tool: `main.ts`, `README.md`, `JUDGMENT.md` (this file),
`.makefun/owner.json`, `.gitignore`. `makefun init` ran before the first write and
created `.makefun/freshness.json` (drand anchor round 34504239) and `LICENSE`
(SPDX MIT). NOT DONE: the program was not run, byte-identity was not measured,
`makefun check` was not run, and nothing was committed. Two `exec` results in this
session tripped execution-risk flags, so all execution steps were stopped per the
system notice and the task's stop condition. No push, no bundle, no submit.

## Revision by the finisher (4 Dec 2026, entry unchanged)

`makefun check` on the first bundle passed 15 gates and failed only
`thinking_revised`: `main.ts` took its final content from a single write. The
finisher revised it genuinely in its own session: the entry.txt round-trip now
compares at byte level (`Buffer.equals` against the UTF-8 bytes of the entry)
instead of comparing decoded strings, so a BOM or a non-UTF-8 byte that still
decodes to the same text cannot slip through. The entry string itself is
untouched (126 characters, two runs byte-identical, sha256 747b65fc...).
