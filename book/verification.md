# Verification handbook

Define the expected observation before coding. Record a versioned fixture, commands, build, actual outcome, smallest failure and remaining risks. A passing script, a reviewer choosing a painting and a new player understanding a clue answer different questions. Keep all three.

## Run from a clean GitHub checkout

```
python tools/check.py
python tests/board_test.py
npm test
python tools/probe.py
python tools/probe.py --spawn PATH_TO_CURRENT_GAME_110
```

Use normal Python 3.11+ with assertions enabled, Git and Node 24. No package install needed. CI runs the first four checks. The last compares normalized Bellwater source against a checked-out Spawn clone and checks for one meadow hook. It does not fetch the clone. Fetch and inspect current heads first. Other meadow features are outside parity scope. From the Spawn root, pipe the full [play text](../tests/lesson.play.js.txt) into spawn play --room dev. This is an interactive test on a shared service. It is never a required public CI credential.

## Evidence matrix

|Risk|Probe and independent oracle|Fail and keep|
|---|---|---|
|Data, recipes, content|Check unique IDs, resolvable recipe inputs in tier order, cycle-free job graph and generated documents. Follow up with zone and date reachability in game.|First missing ID, originating file and prior tier.|
|Farming|Compare daily wet-bit simulation with independent closed form. Include final viable night, first late night, dry pulse, frost and protected bed.|Seed, input days, expected counts and received goods.|
|Economy|Replay 1,000 repeated sale attempts on one receipt, race two final harvests, split and recombine stacks. Track opening + produced − consumed − closing totals for each item.|Any nonzero difference outside declared sinks.|
|Fuzzing|Use stable seeds, then delete chunks of commands to minimize failures. Vary invalid slots, negative amounts, repeated, reordered and missing sequences. Preserve regression traces.|Unhandled exception, negative inventory, duplicate payment, irreversible lock or nonfinite position.|
|Mutation|Run untouched baseline first. Change guards, amounts, day order and duplicates in temporary copies. Reject syntax crashes as proof of a test. Review surviving mutants manually.|Require all targeted financial and save mutations caught. Add a regression before fixing an escape.|
|State machines|Generate all legal short transitions and illegal adjacent skips, cancel just before commit, save between inputs. Compare replay from clean snapshot against uninterrupted state.|First divergent field, preceding command and receipt.|
|Differential and metamorphic|Permute independent actions, split batches, vary frame rate, change language and assist settings, reverse two commuting operations.|Different rewards or facts when semantics should match.|
|Save durability|Truncate every boundary of a small fixture, inject schema 0 and future version, migrate twice, interrupt at commit and immediately after.|No silent reset allowed. Retain original and recovery transcript.|
|Multiplayer|Separate clients on separate accounts with consent, one observer, then 2 and 4 helpers. Inject 50/150/250 ms delays and disconnect the initiator. Test contested water, voting, host exit, private facts.|Duplicate reward, leaked personal fact, unresolved queue, permanent divergence.|
|Visual fidelity|Fixed seed 91477, same map, scale, phase, frame, hardware class, camera and UI locale. Compare exact pixel plate before compression. For screenshots inspect heatmaps and manually record accepted changes.|Any missing landmark, unreadable action, seam, clipped copy or silhouette collision.|
|Sound|Log event IDs and time. Separately listen in mono, headphones and phone speaker. Review ducking, transitions and caption parity.|Clipping, lost cues, cut loops, harsh repetition or inaccessible clues.|
|Performance|Capture cold and warm load, peak RAM, draw count, p50/p95/p99, frame hitches and 30-minute thermal drift in busy Square and heavy rain.|Provisional p95 ≤16.7 ms desktop and ≤33.3 ms mobile at agreed hardware. No growth after 20 scene unloads. Name the device.|
|Usability|Uncoached new players start from a blank save. Record first plan, mistakes, recovery and frustration without naming the player.|No leading directions. Note any intervention and rerun independently.|
|Longevity|Compare four play styles through multiple years, tally purposeful choice time, travel, repetition, waiting, idle and assisted time separately.|A calendar model cannot pass this gate.|

### Human gates and release

Run an initial five independent first-hour sessions, at least one using touch and one using assisted controls. Aim for four of five who can feed the crew without a hint and predict the next wet plot. Report raw results and individual failures. For Q08 collect at least three complete solo routes and two co-op farms, including one gentle campaign. Report median, range and active hours per participant through C12 and the epilogue separately. Target a median at least 100 engaged hours through the first epilogue, under 5% forced waiting and no dry week without a self-chosen project. Investigate major gaps by play style. Never pool co-op hours into one playthrough. Keep results provisional with small samples.

Priority 0: corruption, duplication, privacy or irrecoverable progression. Stop affected rollout, preserve a clean fixture and restore last known good. Priority 1: blocked route, crashes, major accessibility or recurrent performance failure. Must fix and rerun affected suites. Priority 2: isolated polish with workaround, log owner and review target. No unresolved priority 0 or 1 for owner release review. Roll back using a forward revert of the relevant integration only, with compatibility for saves already written. Review third-party rights and public redaction. Only the owner authorizes release.

**Evidence note** — job and ticket, scope, platform, GitHub and Spawn revisions, fixture and seed, command or steps, oracle, actual, review class, attachment, open defects, reviewer and retest date. Label skipped or unavailable checks. A changed baseline needs a separate explanation and named review. Do not post raw logs with identities.
