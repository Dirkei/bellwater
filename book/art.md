# Visual direction • A river you can read

![Ferry Bank interaction study](../art/ferry-bank.png)

This first field plate tests color groupings and shoreline readability. Keep it as a baseline until an art review accepts a replacement. The goal is dense, individually drawn clusters and a quiet route between them. The private references inform composition and craft. Never put the reference files in the repository or extract their pixels, type, panels, characters or layouts into the game.

## Frame construction

Work at 480×270 with a 16×16 world tile and a 16×30 walking character. Anchor soles at (8,28) in a 32×40 action cell with the same offset in all directions. Native first, then 2× and 3× nearest scaling. Snap camera once per frame. Expand field of view on ultrawide within map bounds. On portrait, reframe to the character and move the inspect strip below. Use discrete UI scales. The training plate presently uses CSS contain and can have uneven pixels at fractional scale.

Light falls from upper left. Put the shadow two pixels down and right at noon. Ground solids hold four linked values. Dark plum #34243B anchors contact and hair, cedar #543239 supports roofs, spice #D08447 and butter #FFC670 pick edges. Move wet shadow toward #183E44, mid leaves toward #458E3F, tips toward #A8DA52. River shelf #67CBBA, run #279DBB, pool #205989. The highlighted bed gets broken ivory corners and a moving marker. Drop saturation around prompts. Reserve near-white pixels for water flashes, eyes and selected actions.

Build ground → wet edges → cast shadows → short plants → foot-sorted figures and props → canopy → weather → light → text. A hidden figure keeps a hat silhouette and contextual outline. Sort identical foot heights by stable entity ID. Avoid a field of independent noise. Set groups of 3–7 leaves, leave a trunk-shaped gap, break the edge once. Keep paths a half value lighter than banks with small interrupted stones. Touch targets at least 44 CSS pixels. Use a spaced, open-counter face for prose and labeled embossed tabs for actions. No text baked into textures.

## Fourteen shots translated into art tasks

|Reference|Bellwater shot|What must survive reduction|
|---|---|---|
|01|Russet terrace, tool shed, pickling rack, ripe rows beside a small inlet|Harvest grades and dense working layout|
|02|Patch tailor under a vine-covered boat hull|One clear threshold, recognizable shop symbol, quiet HUD|
|03|Reed mill on pale gravel between two turquoise bends|Water depth and connected route|
|04|Goat shelter above meadow and short spill|Fence rhythm, three flower groups and one readable gate|
|05|Twin mill falls with a suspended aqueduct|Change in elevation, spray and upstream route|
|06|Close view of a bell rope at the falls|Local mist, wet glints, hand and contact point|
|07|Wide Crown boundary with pollinator strips|Clusters change across a panorama, stable screen density|
|08|Last Light Sale under patched triangular sails|Walkable lanes, three distinct stalls, crowd silhouettes|
|09|Green-thread post with the tag on a foldout chart|Readable letter at large scale and manual advance|
|10|Listening Night on a long landing|Blue depth, warm light on hands and drifting seed lights|
|11|Old pump room before repair|Cutaway walls, bent brass and light shafts lead to the breach|
|12|Nell at the post with her expression strip|Face and live speaker, room for two long text lines|
|13|Two newly watered rows with a dry control|Moisture, hand tool and growth remain distinguishable|
|14|Council boathouse hung with nine painted oars|Strong civic roofline, seasonal vines and invitation at the door|

## Production checklist

- Per biome: 16 cardinal junctions with compatible inner corners per terrain pair, three base variants, two path breaks, a matching cliff cap, wet bank and walkable edge. Tree kit has three crown shapes, exposed root, stump, top fade, blossoms, fruit, snow and four canopy offsets. Author variants as intentional clusters before seeded placement. Keep harvest lanes free of fake collectibles.
- Per crop: seed, sprout, juvenile, flower, ripe, picked and dormant cells, wet and dry soil underneath. Ripe changes silhouette. For perennials draw recovery and next fruit. Animal sheets need four facing sets, walk, idle, feeding, rain and sleep. Insects require resting and flight silhouettes.
- Per resident: unique bag or tool, hat or hair outline, 80×80 portraits with neutral, delighted, skeptical, concerned, hurt and relieved poses. Four-way idle 4 frames at 3 fps, walk 8 at 10 fps, work 8 at 12 fps with contact at frame 4, carry 6 at 8 fps, wave 6 at 6 fps. Foot plants on frames 1 and 5. Check reverse and diagonal transitions. Author left and right hands explicitly for asymmetrical tools.
- Water 8 frames at 6 fps, waterfall 6 at 12, foam 8 at 8. Stagger spray and flow. Show submerged stones before glints. Weather overlays cap contrast under labels. Reduced motion pins ripples, drops and canopy movement. Dusk pools light under awnings. Night preserves a readable footpath and distinct edge at all crossings.
- Use seed, camera, time and animation frame in filenames. Capture native, 960×540, 1280×720, phone landscape and portrait. Review shape in silhouette, contrast in grayscale, tiled seams at 400%, and cuts in motion at real speed. Approval requires a human eye and independent navigation test.
