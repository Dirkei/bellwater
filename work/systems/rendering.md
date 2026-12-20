# Rendering

[All work](../README.md) · [Live ledger](../state.json)

Only whole source pixels move

## PIX01 · Pack lossless atlas and ground edges

Phase 1 · Requires LAB01 · Reserves `game/bellwater/pix`

Render all sixteen corner masks at 2x and 3x

## PIX02 · Sort actors by feet with canopy fade

Phase 1 · Requires PIX01 · Reserves `game/bellwater/pix`

Two players cross under a tree

## PIX03 · Animate river banks, foam and spillways

Phase 1 · Requires PIX02 · Reserves `game/bellwater/pix`

Check tiled seams across four loop boundaries

## PIX04 · Benchmark worst festival canopy

Phase 1 · Requires PIX03 · Reserves `game/bellwater/pix`

Compare handheld and desktop frame traces
