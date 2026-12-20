# LAB01 • Ferry Bank

Scope: the local garden lesson only. Spawn 65081c7, West Bank plate in game/bellwater/bank.js, state machine in bed.js, entry and controls in demo.js. No economy or story state is transferred to the meadow. Automated developer demonstration, pending independent review.

- Desktop Chrome in a private Spawn preview at 960×540. Press B, advance with G seven times, read the 19-shell receipt and Landing Nine line, press B to return. [Opening](../art/ferry-bank.png) and [delivery](first-delivery.png) are the original rendered scenes. A prior rapid keyboard run missed a turn. Static terrain caching reduced redraw work. Short taps during initial loading can still be lost. Wait for the button.
- Spawn dev room using [lesson.play.js.txt](../tests/lesson.play.js.txt) on 65081c7. 12/12 checks passed. Closed on entry, opened with B, E did not garden, G advanced through seven distinct states, B returned to the meadow and reopening reset the lesson. Visual inspection of the server capture showed day 3, 19 shells and Nell's reply. Audio starts were logged. No listening sign-off. This is a single test player in a shared room, not a two-player farming test.
- State test includes duplicated, stale and future commands against the current revision. The full delivery consumes the one basket. Probe script alters a temporary copy of the code, leaving the original intact.
- Limits: local session only, no free walking in the plate, no persistent inventory, ambient soundscape, real-device touch or art acceptance. The meadow and other players keep running under the panel. Enter from a quiet spot. No immunity or combat changes are promised. A future mode transition needs separation of inputs and player spaces.
- Human review needed: Can a first-time visitor spot the highlighted bed and make the delivery? Is the visual density and character scale right? Are both buttons legible on a small phone? Record observations separately before accepting.

## Garden entry and ride compatibility

Reviewed and incorporated the existing Bellwater-only demo.js change from Spawn 6ffbe79 into GitHub base e09f2e5. Git blob f29c87dd40c2f2fef25efa1ef18e11924cd55d66. The entry now reads Sunroot garden with B on desktop. The lesson closes while riding and retains unfinished progress. No meadow files or media imported.

- Reran the linked play script in the shared dev room. All 12 checks held over 12.6 game seconds, including E leaving the seed intact, all seven steps, exit and restart. Spawn moved from cfafa3b through eb68bde during verification. The lesson source stayed identical. The live runner did not report its exact server revision.
- Run npm test from the root. The new tests/lesson.test.js simulates desktop and touch labels, ride entry before and during practice, blocked B/G input and resuming at stage one. All three Node tests passed. The ride test stubs the camera and canvas. Real ride transitions and phone layout still need human review.
- Run python tools/probe.py --spawn with the game-110 checkout path. Source and hook matched, all eight selected mutants failed as expected and 12,000 crop windows agreed.
- Independent reviewer should try the lesson without hints, check the phone controls and ride transition, and record the result before accepting LAB01. ENG01 is next if accepted. Return LAB01 for fixes if needed.
