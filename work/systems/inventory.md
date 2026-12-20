# Inventory

[All work](../README.md) · [Live ledger](../state.json)

Item totals conserved across moves

## BAG01 · Define item stacks, quality, instance keys

Phase 1 · Requires ENG02 · Reserves `game/bellwater/bag`

Merge cap and reject mismatched qualities

## BAG02 · Implement quick belt, split and sort

Phase 1 · Requires BAG01 · Reserves `game/bellwater/bag`

Fuzz drag cancellation with full slots

## BAG03 · Connect locked household and town chests

Phase 1 · Requires BAG02 · Reserves `game/bellwater/bag`

Two simultaneous last-stack requests

## BAG04 · Add recovery mailbox and search

Phase 1 · Requires BAG03 · Reserves `game/bellwater/bag`

Collect overflow exactly once after reconnect
