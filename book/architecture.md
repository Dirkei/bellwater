# Architecture and field notes

## Current deployment

GitHub game/ contains the Bellwater slice of @zezima/game-110. Keep the game-110 clone separate. The project depends on that world's other tools. Copy only approved, claimed Bellwater changes, and merge the bellwater/demo entry into the existing tools list. Never replace the entire Spawn tree or overwrite its newer world.yml. Spawn records engine-generated architecture and other people's features independently.

The LAB01 tool creates a local button property. B or the entry label opens a player-local overlay. G advances the seven actions through bed.js with an expected revision. bank.js rasterizes original art on a 480×270 OffscreenCanvas. The static terrain and deterministic random-state boundary are cached. A generation counter keeps an older asynchronous image from replacing a new state. Demo tones are synthesized on interaction. Closing destroys the panel and revokes its image URL. Finishing and reopening resets practice. This disposable loop never pays into a real account. The existing shared meadow keeps simulating behind it. The instructional scene is a test of integration, interaction and pixel direction.

## Destination architecture

|Layer|Owns|Must never do|
|---|---|---|
|Input and presentation|Map buttons, touch, controller and focus to intents. Preview paths and costs. Draw HUD and sprites.|Grant inventory or decide a trade.|
|Simulation|Stable IDs, integer resource changes, command checks, deterministic day order and events.|Read device wall time, locale, browser state or animation phase.|
|Content|Catalog revision, immutable authorship data, dialogue variants, spawn masks and prices.|Store personal state or execute unreviewed scripts.|
|Authority|Membership, permissions, command sequencing, scarce goods, budgets and shared progression.|Trust a player's declared result or currency total.|
|Persistence|Snapshots, revision-guarded operations, receipts, migrations, recovery and exports.|Let clients edit another profile or share production data with test.|
|Tools|Headless tests, traces, proof captures, catalogs and import checks.|Push the entire world to GitHub or upload personal data.|

Use a distinct Bellwater space before supporting walking. Transition away from the meadow with a safe spawn point, no lingering attack and no moving someone already riding the coaster. Store a return anchor, release any meadow inputs and reset camera on return. Block transfer during an unacknowledged trade. Validate separation with a second player who remains in the meadow. Root hooks must be negotiated with other editors. Keep teaching and release saves separate.

### Engine probes

Consult spawn ref, spawn ref read drawing, spawn ref read bodies, spawn ref read server and spawn ref read minds on the target build. The installed client exposes preview, play, room and game_db. The installed clone rejected the starter command during discovery. LAB01 proved an opt-in native panel without replacing the meadow. A separate flat camera is a future experiment. Test front-facing quads, a shared atlas, whole-pixel sampling and orthographic framing in a named space. Keep animated visuals on the GPU or sprite layers. Do not send PNG frames per game tick. If offscreen drawing is unavailable, pre-bake authored atlas sheets and carry them through the approved content-addressed upload path. Keep source sheets, manifests and hashes in GitHub.

The engine guide describes per-player fields with a 4 MB allowance, private state options, authoritative server properties and transactional SQL jobs. Confirm actual serialization and quota behavior on test slots. Budget under 512 KiB private snapshot, compact plots into chunks, keep catalogs and animation out of saves. Prototype SQL constraints in dev only using database.sql and normal job APIs. The guide describes SQL statement lists as a transaction. Prove conflicting writers and lost replies before shipping trades. If unavailable keep exchange disabled, use capped shared gifts with server receipts and show pending state. No live database operations in CI. No secrets in requests from game clients.

### Command contract for ENG01

```json
{"v":1,"farm":"fixture-03","seq":91,"base":455,"kind":"plant","cell":[19,30],"item":"P01","count":1}
```

Derive actor from session. Primary receipt key is farm, actor, sequence. Check existing receipt before comparing base revision. If the same key carries another payload reject it. Check current membership and role, tile adjacency, legal season, stack and valid target. Commit total debit, tile change and immutable receipt at revision 456 in a single transaction. Emit PlantPlaced with a command ID for deduplicated effects. A duplicate receives the old result. A different claimant at revision 455 gets a conflict and an authoritative diff. Never retry an irreversible action with a new sequence silently. Group a shared day under its own unique day key. Record the ruleset, catalog and RNG stream versions. Build fixtures with synthetic identifiers.

World save owns season, weather, routes, leases, reservoirs, services, shared money, consented votes and public exhibits. Player save owns identity, appearance, skills, wallet, private choices, individual facts, preferences and inbox. Separate per-farm contributions from account achievements. Visitors can observe and talk, helpers can tend and harvest to a designated chest, stewards can schedule water, owners can manage access and backups. Transfers require a displayed, versioned offer and both consents. Joining a farm never merges private wallets. A departing worker keeps their own goods. An orphaned public queue returns to its project shelf.

Version v1 requires schema, catalog version, room revision, absolute day, last commit, stream seeds, collections, map deltas, personal records and pending receipts. Validate data before mutation. Migrate a copy one version at a time. Keep an unmodified backup until reload succeeds. Unknown future versions open read-only recovery. Retired IDs map to replacement or a labeled voucher. Preserve awarded seals. Test byte truncation, repeated migrations and host departure. Keep bounded diagnostic event history opt-in and anonymized. Never log a room token, chat or player identity.

## Delivery boundaries

- Confirmed from play: developer-room assembly, local inputs, timed actions, generated art, a return path and seven progression states. No evidence yet for the full campaign, durable multiplayer, cross-device performance, mobile gesture fallback, Savi writing to GitHub directly or visual acceptance.
- spawn preview compiles local changes. spawn play --room dev joins the live development room for the duration of the test. Review the test before running, avoid resetting the room, and conserve shared test quota. Live release is never part of a job completion. See [coordination](coordination.md).
