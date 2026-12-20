# Persistence

[All work](../README.md) · [Live ledger](../state.json)

An older save can always resume

## SAV01 · Define room, slot and personal records

Phase 1 · Requires ENG02 · Reserves `game/bellwater/sav`

Round-trip empty and max IDs

## SAV02 · Write revision and receipt in one transaction

Phase 1 · Requires SAV01 · Reserves `game/bellwater/sav`

Simulate lost acknowledgement

## SAV03 · Implement v0 import and v1 backup restore

Phase 1 · Requires SAV02 · Reserves `game/bellwater/sav`

Truncated save opens recovery without overwrite

## SAV04 · Exercise long saves and rollback

Phase 1 · Requires SAV03 · Reserves `game/bellwater/sav`

800 days with size budget and staged migration
