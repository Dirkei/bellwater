# Waterworks

[All work](../README.md) · [Live ledger](../state.json)

Water is conserved at every branch

## TIN01 · Model sluice graph and reservoirs

Phase 1 · Requires FAR02, DAY02 · Reserves `game/bellwater/tin`

Reject loops that manufacture water

## TIN02 · Implement flow preview and drain control

Phase 1 · Requires TIN01 · Reserves `game/bellwater/tin`

One gate shared between two fields

## TIN03 · Simulate salt and reed filtration

Phase 1 · Requires TIN02 · Reserves `game/bellwater/tin`

Flood recedes with manual bypass

## TIN04 · Design valley-scale allocation vote

Phase 1 · Requires TIN03 · Reserves `game/bellwater/tin`

Tied vote keeps prior canal configuration
