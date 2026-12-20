# Bellwater • Design brief

An upstream farm can change who gets to come home. You tend the lock gardens at the end of a ferry route. Each morning the same water can fill your beds, lift a boat over a sill, or flood the meadow where the pollinators sleep. Your neighbors change their habits in response. The town carries the history of your choices in its gardens, ferries and evening songs.

The first delivery is a local training scene. Everything below describes the production game. Target one to four friends, with a complete solo route. Work, planting and conversation happen in a walkable, top-down sprite world. Keep the meadow as a separate doorway. Never convert its combat equipment, holdings or avatar model into Bellwater content.

## The first evening at the controls

|Minute|On screen|What we want someone to learn unaided|
|---|---|---|
|0–1|A ferry grounds by the empty steps. A three-note knock, then a fourth from below. A coat sleeve and an empty bowl come into frame.|There is somebody to help. The shore is walkable.|
|1–3|A packet hangs from the brass gate. Focus shows a seed silhouette over six open beds. Turn a handle and a blue thread travels between rows.|Planting, focus and water direction. A dark furrow and droplet notch mean wet.|
|3–6|Nell moves with the runoff to a lower step. The crew offers a bowl for two wild pears if you would rather walk.|A different activity can settle the same promise.|
|6–9|A route sign forecasts the next rain. The bunk lamp offers rest and lists jobs completed overnight.|Tomorrow is predictable. Unfinished work is safe.|
|9–15|Resolve the first crop, take food to the pier, turn the address tag over. The ferry leaves a green cord on a post.|A solved problem reveals another. The town changed while you worked.|

The guided LAB01 prototype compresses these decisions into seven actions so we can test the art and transaction first. The production slice must support wrong turns, tool selection, walking and the alternate route.

## Time, energy and a reason to change plans

- A year has 96 days, in order Bud, Highsun, Russet and Rime. Each lasts 24 days. The calendar shows two weeks of upcoming events plus all seasonal last-plant dates. Absolute day starts at 1. A week lasts six days with market on days 3 and 6. Morning begins at 06:00, final ferry at 21:00, soft return at 24:00. Each simulated hour lasts 70 real seconds for a 21-minute uninterrupted day. Resting early is always available. No real-date waits.
- Two 9-hour tides alternate flood and ebb. On odd days flood starts at dawn, on even days ebb does. Show the next phase and countdown. Clear days restore six water units, rainy days twelve and irrigate exposed beds. Draw from a dedicated weather stream seeded by save and day. Rain probability by season is 35/20/40/15 percent, with Rime rain depicted as sleet. After four dry days guarantee a shower. Forecast the next two days accurately. A weekly glittering shoal replaces hidden luck with a public, seeded opportunity.
- Start with 90 vigor. Dig 2, water a cell 1, clear a branch 3, break stone 4, cast 2, light a quarry marker 1. Walking, tending animals, harvesting, socializing, placing furniture and observing cost zero. Invalid commands never cost energy. At zero, offer picnic, shelter, talk or sleep. Soup restores 20 up to capacity. Tea discounts the next three charged actions, minimum cost one. No fainting debt.
- Solo pauses in reading, settings and route planning. Shared time continues during private menus. Give warnings at 20:00 and 23:00 with an opt-in joint pause. All present active players consent to early rest. AFK after two idle minutes with warning and cancel. Never sleep all-idle farms, and never advance an empty farm. Late guests can read a morning digest.
- Midnight closes new actions, settles accepted ones, records earnings, finishes queues, spends irrigation, advances plants and animals, computes weather and travel, moves residents, queues personal mail, then commits one new revision. A day ending on a festival schedules the same checks. Come home with your inventory. Do not invent missed days from wall-clock time.

## Farm and river rules

Start with a 12×10 lease, six prepared beds, six P01 seeds, 48 shells, can, trowel and one free bunk. Choose Bank terrace (easy irrigation), Wicker island (extra baskets, smaller contiguous plots), or a Crown lease (two mature trees, fewer open squares). Every start has a route to the public pump and a free small crop. A painted ring and hold-to-expand footprint show cost and crop result before changing any tiles.

A growth night requires water, suitable season and space. A crop ready on morning 24 is harvestable. Planting after the last safe date requires explicit consent or a cloche. Unprotected plants returning to the wrong season leave mulch and recover one labeled seed per type. Trees need clear trunk and crown space at planting and age independently of watering. Dormant in Rime, other seasons hold up to three fruit. Two different flowering trees within four tiles grant one extra fruit per cycle. Taps and grafts retain tree IDs. Weather changes neither stored grade nor harvested counts. [Planting catalog](crops.md).

A reservoir holds 12 units. At dawn carry at most six unused. Send one per dry bed, two per crossing or three per habitat pool. Preview inflow, stored total, withdrawals and runoff. Reject an overdraft. Splitters divide integers, odd unit down the marked branch. Reject cycles at placement and validate again on load. The manual pump exchanges three vigor for two units without exceeding capacity. Irrigation reaches one cell per unit. Salt adds one mark after a second consecutive brackish watering. At two marks reduce quality one grade until a filter or fresh rain clears it. Essential paths never depend on water quality.

Crossing example: six units, four beds, a two-unit ferry and a three-unit pollinator pool. Beds plus ferry leaves none. Choose the pool and ferry, use the one spare unit, pump twice to finish the other three beds, then keep one. Show the orchardist waiting at the bank, boarding or heading to the upper path as the decision changes.

## Progress budget

[Chapters](chapters.md) require the previous chapter, earliest in-game day, and one of two proofs. Open the journal as soon as a clue is seen. Credit eligible work before the date and queue the acknowledgement once. Date floors are experimental. Each gate must offer a visible near project, a different skill route and a social activity. A free manual alternative stays usable while the workshop license is pending.

|Days|Primary change|Planned engaged minutes/day|Hours|
|---|---|---:|---:|
|1–24|Crew, address and first alarm|14|5.6|
|25–96|Pollination, shared flow, winter crossing|16|19.2|
|97–192|Floating neighborhood and archive|17|27.2|
|193–288|Quarry, salt coast, deed|18|28.8|
|289–384|Flood rehearsals, decision and next season|17|27.2|

The budget totals 108 hours through the first epilogue. It includes tending, discoveries, social choices and building. Measure separate active minutes for each player. Fast sleep and skilled routing can finish earlier. Add genuinely new decisions where players report empty stretches. Move the date earlier when a gate has no remaining purpose. The goal is at least 100 hours of worthwhile play, with no promise until Q08.

## After the bells

At dawn after C12, show the ending chosen and unlock a 24-day hosting project. Invite three visiting households, build a guest landing or borrow a pier, print a seasonal chart and run one public day. The moving harbor cycles districts every six days, the commons hosts the school, rotation keeps both on an alternating timetable. Benefits are equivalent. Continue planting without an ending screen lock. Offer a legacy save slot with one cosmetic pennant, a preserved garden plan and a blank economy. Optional completion tracks all resident promises, 24 species, 48 crafted items, 24 crops, eight gatherings and eight districts. Earned seals retain catalog version.
