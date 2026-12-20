# World

[All work](../README.md) · [Live ledger](../state.json)

Every destination has a return path

## MAP01 · Compile ferry bank collision and tile masks

Phase 1 · Requires ENG01 · Reserves `game/bellwater/map`

Flood fill spawn to bed and pier

## MAP02 · Stream orchard and village around bridges

Phase 1 · Requires MAP01 · Reserves `game/bellwater/map`

Backtrack ten boundaries without seam or duplicate

## MAP03 · Author elevation transitions and gate signs

Phase 1 · Requires MAP02 · Reserves `game/bellwater/map`

Approach closed causeway from each side

## MAP04 · Link all eight districts and accessible ferries

Phase 1 · Requires MAP03 · Reserves `game/bellwater/map`

Test missed last boat and recovery after save
