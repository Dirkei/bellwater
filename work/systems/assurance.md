# Assurance

[All work](../README.md) · [Live ledger](../state.json)

Evidence must identify the exact tested build

## QA01 · Create headless fixture loader

Phase 0 · Requires no earlier work · Reserves `game/bellwater/qa`

Fixed seed gives identical hashes

## QA02 · Add property and mutation runners

Phase 0 · Requires QA01 · Reserves `game/bellwater/qa`

Kill dupe and boundary mutants

## QA03 · Capture visual, input and audio baselines

Phase 0 · Requires QA02 · Reserves `game/bellwater/qa`

Reject stale hash and viewport mismatch

## QA04 · Publish evidence index and regression recipe

Phase 0 · Requires QA03 · Reserves `game/bellwater/qa`

Reproduce bug from minimal steps
