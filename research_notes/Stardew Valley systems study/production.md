# Stardew Valley daily life, production and trade

## What makes a day a decision?

### Takeaway

A single weather forecast can change the most useful tool, reachable fish, people to meet and time left to spend elsewhere. The strongest link is the opportunity to exchange tomorrow’s routine for a better future routine.

### Cited Findings

- **Day and night.** A farmer can turn in early between the 6 am start and 2 am cutoff. Going past midnight ordinarily reduces recovery. The regular overnight flow includes earnings and saving. Nightfall shifts with season and room lighting and environmental sound can change with it. [Day cycle](https://stardewvalleywiki.com/Day_Cycle)
- **Stamina and attention.** Most tools spend energy. Scythes, weapons and pans are exceptions. Food can replenish the bar. Energy costs can be fractional as skill improves. A tool’s proficiency, effects and fuel should therefore be distinguished when assessing how many actions fit in a day. [Energy](https://stardewvalleywiki.com/Energy), [tools](https://stardewvalleywiki.com/Tools)
- **Forecasts.** Tomorrow’s weather is available on television. Weather affects dialogue, schedules and catch availability. Rain spares outdoor irrigation but leaves greenhouse pots to their owner. Even snow leaves winter crops needing water. The uncommon summer green rain brings vegetative changes including a temporary flush of weeds. [Weather](https://stardewvalleywiki.com/Weather), [watering cans](https://stardewvalleywiki.com/Watering_Cans)
- **Luck.** Another television program describes today’s luck. This affects particular outcomes such as treasure during fishing. A forecast reveals an existing roll. The interpretation varies across the systems using it. [Luck](https://stardewvalleywiki.com/Luck)
- **Seasons.** Four periods of 28 days coordinate seed shelves, catch and forage tables, festivals and field survival. Exceptions include plants that span compatible seasons and spaces outside the usual rules. [Seasons](https://stardewvalleywiki.com/Seasons)
- **Co-op.** Ordinary menus generally leave the clock running with other farmers active. Everyone must be asleep or passed out for overnight settlement, followed by confirmation. While waiting in bed a player can recover. [Multiplayer](https://stardewvalleywiki.com/Multiplayer), [day cycle](https://stardewvalleywiki.com/Day_Cycle)

### Inferences

- **Forecast contract.** Sample tomorrow once per region, separately from today’s luck. Save region, date, generator version and outcome. Opening a forecast repeatedly or adding a cosmetic random draw should never change the next day. Show one actionable consequence, such as an extra hour available to forage.
- **Last useful minute.** Model departure, arrival, transaction and return separately. A vendor can be inside after service ends. Explain the distinction on the map. Offer low-energy options such as rearranging shelves or walking to a neighbor.
- **Sleep boundary.** Keep the calendar date stable through the post-midnight work window. Settle by journaled day ID. Test a second sleep message, a disconnect after earnings but before acknowledgment, and a join during transition. Assert one ledger entry, one crop update and one sunrise.
- **Pacing experiment.** For a 100-hour target, 15 active minutes per played day implies 400 days. At 20 active minutes it takes 300. Count early bed, repeat chores, waiting, exploration, dialogue and idle periods separately. Use the measured distribution to size content. Merely counting calendar days cannot validate the target.

### Gaps

- This is a design study of the 1.6-era system family. Exact real-time duration across locations, devices and menu states was not benchmarked. Spawn’s reconnect, pause and persistence behavior needs independent testing.

## How does land become a progression system?

### Takeaway

Time savings have a shape. Watering a row, a block or a fixed radius changes where a player puts paths, fences, trellises and cash crops.

### Cited Findings

- **Starting identity.** The eight map choices trade arable area for access or start conditions. A water-heavy layout privileges fishing. Four Corners favors division among players. Meadowlands starts with poultry and a coop. The original map choice persists. [Farm maps](https://stardewvalleywiki.com/Farm_Maps), [1.6 change log](https://www.stardewvalley.net/stardew-valley-1-6-update-full-changelog/)
- **Plot state.** Till before planting. Water can precede or follow seed placement. Growth counts nights after sowing. Ordinary dry days delay growth. The seasonal boundary can destroy an otherwise harvestable crop. A mature repeat producer still needs irrigation for further production. [Crops](https://stardewvalleywiki.com/Crops), [watering cans](https://stardewvalleywiki.com/Watering_Cans)
- **Inputs and risks.** A single soil treatment can emphasize grade, growth rate or retained moisture. Farming skill affects harvest grade. Larger plantings face crows if unprotected. Certain contiguous crops can combine into oversized produce. [Fertilizer](https://stardewvalleywiki.com/Fertilizer), [farming](https://stardewvalleywiki.com/Farming), [crops](https://stardewvalleywiki.com/Crops)
- **Charged tools.** Starting with 40 charges, the can gains both capacity and area. Copper reaches a line of three, steel five, gold a three-by-three patch. Upgrading removes the tool for an intervening day before pickup. Material and cash costs compete with other expansion. [Watering cans](https://stardewvalleywiki.com/Watering_Cans), [tools](https://stardewvalleywiki.com/Tools)
- **Fixed irrigation.** The three basic sprinkler footprints cover 4, 8 and 24 surrounding cells at farming levels 2, 6 and 9. Recipes introduce metals, refined quartz and ultimately a battery. The morning pass acts on tilled soil. Sand and garden pots impose exceptions. [Sprinkler](https://stardewvalleywiki.com/Sprinkler), [quality sprinkler](https://stardewvalleywiki.com/Quality_Sprinkler), [iridium sprinkler](https://stardewvalleywiki.com/Iridium_Sprinkler)
- **Alternative clocks.** Orchard trees require 28 days to mature, then bear daily in season and hold at most three unpicked fruits. They need no watering. A greenhouse converts a community project or purchase into year-round arable space. [Fruit trees](https://stardewvalleywiki.com/Fruit_Trees), [greenhouse](https://stardewvalleywiki.com/Greenhouse)
- **Limits on buying.** Four 1.6 crops draw players away from the usual store. A seed maker trades a harvest for an uncertain supply of seeds. Most rolls return the same species, with exceptions. [Developer change log](https://www.stardewvalley.net/stardew-valley-1-6-update-full-changelog/), [seed maker](https://stardewvalleywiki.com/Seed_Maker)

### Inferences

- **Calendar oracle.** For a single-season crop ending on day D, sowing on s with g watered nights, m missed nights before first harvest and repeat interval r, the first harvest is s + g + m. With perfect subsequent care and immediate harvests, expected opportunities are zero if late, else 1 + floor((D − s − g − m) / r). This simplified model excludes speed modifiers. Test day 23 + 5 against day 24 + 5 in a 28-day fixture, then miss one watering. Keep the fixture independent of the actual calendar chosen for the game.
- **Interaction parity.** Check that the highlighted cells, simulated cells, energy charge and changed sprites agree in every facing. Generate overlapping sprinkler crosses, clipped corners and dry soil beneath placed objects. Run dry, manually watered, rainy and automated plots side by side. Advance each eligible tile once.
- **Reward design.** Freeing time matters only if there is something else to do with it. Show before-and-after route time, then offer a new activity in the saved window. A repair week should have a loaner or forecast-safe path. Keep the last seed of a story species recoverable.

### Gaps

- No claim about the best map, precise giant-crop probability, fertilizer stacking across every temporary effect or relative player preference follows from these mechanics. Those require targeted reproduction or playtests.

## How do living producers reward care?

### Takeaway

A barn tests food planning, friendship and daily attention at different rates. The most interesting alternatives are producers whose placement or surrounding habitat changes their output.

### Cited Findings

- **Roles.** Pets build affection, a mount changes travel, wildlife contributes atmosphere, and farm animals produce goods. Age, species, mood and friendship affect results. Chickens and cows can produce daily, goats typically every other day. Petting and feeding affect condition. [Animals](https://stardewvalleywiki.com/Animals)
- **Housing.** Coop and barn improvements permit more kinds of residents. Ducks and rabbits belong to different stages of the coop path. Goats, sheep and pigs expand the barn path. [Coop](https://stardewvalleywiki.com/Coop), [barn](https://stardewvalleywiki.com/Barn)
- **Winter supply.** A silo stores up to 240 hay. Hopper access is independent of physical distance. Without outside grazing, a housed animal generally needs one hay per day. Feed can come from cutting grass or purchasing supplies. Deluxe housing handles feeding from available stock. [Silo](https://stardewvalleywiki.com/Silo), [hay](https://stardewvalleywiki.com/Hay)
- **Collection.** An automatic collector can retrieve animal products and hold up to 36 stacks. It changes which work remains for the farmer. [Auto-Grabber](https://stardewvalleywiki.com/Auto-Grabber)
- **Habitat.** A nearby blooming flower can change honey at pickup. The harvest order matters. A tapped tree provides different resources by species, including crafting inputs. Pond populations request items to pass capacity milestones, with further growth still taking time after a request. [Bee house](https://stardewvalleywiki.com/Bee_House), [tapper](https://stardewvalleywiki.com/Tapper), [fish pond](https://stardewvalleywiki.com/Fish_Pond)

### Inferences

- **Supply test.** Eight animals over 28 entirely indoor days require 224 feed under the reference assumptions. Nine require 252. A capacity preview that only shows current stock conceals the 12-unit shortfall in the second case. Display projected days of care and a fallback source.
- **Animal state.** Track bond, last care day, hunger, maturity and production timer separately. In a two-player household, simultaneous pats should animate twice if desired while awarding a once-per-day bonus only once. A full collection tray should hold a pending product or visibly stop production.
- **Habitat contract.** Choose whether flowers count at production or pickup and preview the consequence. Check ties between equally distant flowers, harvesting one before collecting honey, chopping a tapped tree, moving a pond mid-request and loading a save from before the species catalog expanded.

### Gaps

- The goal here is a legible care economy. The precise mood probability tables and unusual animal exceptions were not independently reproduced.

## Where do materials, recipes and machines create real choices?

### Takeaway

A recipe links a discovery, a place, a set of eligible inputs, a clock and an output. Distinguishing scarce ingredients from scarce machine hours helps keep multiple routes attractive.

### Cited Findings

- **Knowledge.** Crafting begins with a small set of known plans. Skills, people and purchases expand it. Cooking has its own learned recipes, including television lessons with a cookbook catch-up route. [Crafting](https://stardewvalleywiki.com/Crafting), [cooking](https://stardewvalleywiki.com/Cooking)
- **Home and food.** A first home upgrade supplies the kitchen and fridge. Field cooking offers an alternative. Food and drink bonuses have separate replacement rules. An unbuffed meal can restore energy while a food bonus remains active. Later a cellar adds space for aging. [Farmhouse](https://stardewvalleywiki.com/Farmhouse), [cooking](https://stardewvalleywiki.com/Cooking)
- **Carry and storage.** Two backpack expansions each add twelve slots. A normal chest holds 36 stacks with up to 999 identical items per slot. A workbench draws across adjacent compatible chests, including diagonals. A kitchen sees carried and refrigerated ingredients. [Inventory](https://stardewvalleywiki.com/Inventory), [chest](https://stardewvalleywiki.com/Chest), [workbench](https://stardewvalleywiki.com/Workbench), [cooking](https://stardewvalleywiki.com/Cooking)
- **Resource conversion.** Obtaining copper ore can trigger a furnace lesson. Five copper ore and coal smelt into one bar. A fish smoker also consumes coal, doubles the fish sale price and preserves its grade. These uses compete even when fishing and mining are separate activities. [Furnace](https://stardewvalleywiki.com/Furnace), [fish smoker](https://stardewvalleywiki.com/Fish_Smoker)
- **Batching.** For ordinary qualifying fruit with base value p, preserves pay 2p + 50 and wine pays 3p before bonuses. The jar occupies 4,000 processing minutes. Five qualifying fruits can instead become a dried batch worth 7.5p + 25 next morning. Grapes have a distinct route. Drying ignores input grade. [Keg comparison](https://stardewvalleywiki.com/Keg), [preserves jar](https://stardewvalleywiki.com/Preserves_Jar), [dehydrator](https://stardewvalleywiki.com/Dehydrator)
- **Aging.** Some processed products can gain grade in casks. Basic wine takes two seasons to reach the highest grade, which doubles its value. Early withdrawal is possible. Overnight machine hours have a different conversion than daytime hours. [Cask](https://stardewvalleywiki.com/Cask), [day cycle](https://stardewvalleywiki.com/Day_Cycle)

### Inferences

- **Worked comparison.** At p = 40 a jar yields 130 versus wine at 120. At p = 100 those totals become 250 and 300. For five ordinary 100-value fruits, one dried batch realizes 775 versus 500 raw. Its lower per-fruit uplift can still be attractive with excess fruit and few machines. These are gross reference calculations without grade premiums, labor, construction or sale bonuses. Never infer an optimal strategy from gross output alone.
- **Balance metrics.** Track net change against immediate sale of the actual input grade. Divide by constrained machine hours, occupied floor area and active player seconds separately. Account for fuel, purchase cost, travel and the delay before a player can reinvest. Test a modest household, mass production and a player who ignores processing.
- **Transaction tests.** Preview specific ingredient stacks and reserve all of them together with output capacity. Fuzz overlapping ingredients, alternative fish, protected heirlooms, two benches drawing from one chest, partial stacks, zero quantity, station relocation and disconnects. Refuse a failed craft without losing inputs. Check that save and reload preserve remaining duration and cannot duplicate a finished batch.
- **Mutation tests.** In a test copy, remove a grade check, replace a strict bound with an inclusive one, omit a fuel cost and grant output before capacity succeeds. The relevant tests should fail for each change. Include overnight and short-day fixtures to catch double advancement.

### Gaps

- The model above covers representative machine families. Product exceptions, rounding and all profession pairings are outside the example. Measure the new game’s own price tables and clock through simulation before balancing rewards.

## How do sale routes and professions sustain a long campaign?

### Takeaway

The player chooses between immediate liquidity, overnight settlement, investment and future specialization. A route becomes interesting when an earlier choice has consequences that can later be revisited.

### Cited Findings

- **Settlement.** For goods accepted by both routes, merchant sale and shipping pay the same under ordinary equivalent conditions. A shop pays immediately. Shipping pays after sleep and feeds shipping-specific tracking. Only the latest deposit is normally retrievable from the main bin. [Shipping](https://stardewvalleywiki.com/Shipping)
- **Retail access.** The general store carries seasonal seeds. Its building can remain accessible when counter service has ended. Community restoration changes the weekly closure. A traveling vendor rotates stock on recurring weekdays, and a bookseller visits twice each season on marked dates. [General store](https://stardewvalleywiki.com/Pierre%27s_General_Store), [traveling cart](https://stardewvalleywiki.com/Traveling_Cart), [bookseller](https://stardewvalleywiki.com/Bookseller)
- **Building as a calendar commitment.** Carpenter projects take time, festival dates affect work, and the builder may be unavailable for social calls. Home upgrades connect decor, cooking and aging to construction. [Carpenter’s shop](https://stardewvalleywiki.com/Carpenter%27s_Shop), [farmhouse](https://stardewvalleywiki.com/Farmhouse)
- **Experience.** Harvesting and livestock work raise farming. Tilling and watering alone do not. Tool proficiency improves on leveling. Recipes and profession effects arrive through the overnight flow. Levels five and ten offer branching choices. Farming can first favor eligible animal goods at +20% or crops at +10%. The crop branch can later boost many artisan goods by 40%, with exceptions. [Skills](https://stardewvalleywiki.com/Skills)
- **Reconsideration and mastery.** A paid profession reset lets a player change direction with an overnight transition. After all five skills reach ten, surplus experience contributes to a common pool. Farming contributes at half rate. Players choose the order of the increasingly costly mastery rewards. [Statue of Uncertainty](https://stardewvalleywiki.com/Statue_Of_Uncertainty), [Mastery Cave](https://stardewvalleywiki.com/Mastery_Cave), [developer change log](https://www.stardewvalley.net/stardew-valley-1-6-update-full-changelog/)
- **Shared incentives.** Multiplayer lets the group manage shared or separate money. Sale-price improvements can draw on other online players’ professions. The player interacting with an animal earns the experience. [Multiplayer](https://stardewvalleywiki.com/Multiplayer)

### Inferences

- **Sale specification.** Lock the accepted price, eligible bonuses, beneficiary, collection credit and settlement ID when a transaction commits. Test a profession change and a friend leaving between shipment and dawn. Assert that a player cannot benefit twice by joining the same settlement from two devices.
- **Campaign structure.** For each milestone, identify the skill taught, material proof, story consequence, earliest feasible date, fallback and next decision. Put prerequisites in the journal before the wait. Permit parallel projects during construction or maturation. Use alternative proofs for required gates that otherwise force a disliked activity.
- **Balance review.** Plot cash on hand, days until next meaningful purchase, major unlock intervals and share of income by route. Compare blind solo, specialist, cooperative and optimized sessions. Probe for a positive instant buy-process-sell loop, price stacking across clients, an exhausted starting wallet and every shop being closed on the only eligible day. Preserve a free recovery route.

### Gaps

- Public references describe mechanics. They cannot establish sustained enjoyment, the duration of a different campaign or parity on Spawn. Those require independent save replays, live multiplayer tests and human sessions with separate evidence for pacing and comfort.
