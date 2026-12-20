# Workshop

[All work](../README.md) · [Live ledger](../state.json)

Recipes are discoverable before commitment

## CRA01 · Load recipe graph and missing-source hints

Phase 2 · Requires BAG02, ECO01 · Reserves `game/bellwater/cra`

Detect cycles and unreachable stations

## CRA02 · Reserve ingredients and build queue

Phase 2 · Requires CRA01 · Reserves `game/bellwater/cra`

Cancel on full bag returns exact inputs

## CRA03 · Attach stations, power and worker permissions

Phase 2 · Requires CRA02 · Reserves `game/bellwater/cra`

Relocate busy station and save

## CRA04 · Add repeat orders and pinned goals

Phase 2 · Requires CRA03 · Reserves `game/bellwater/cra`

Exhaust fuel with no free output
