# Delivery plan

Each phase ends on evidence. Estimated play hours are a pacing hypothesis. Jobs marked for a later phase can be designed early when their dependencies are satisfied. The graph in [work](../work/README.md) governs implementation order. Check the [ledger](../work/state.json) before work.

|Phase|Design and production goals|Exit demonstration|
|---|---|---|
|0 Feasibility|LAB01 first bed, SKY01 seasonal cues, ENG01–04 deterministic core, QA01–04 fixtures|Developer can play a short harvest, replay a recorded command and reproduce a rejected duplicate. Prove native-scale art on desktop and phone before commissioning all assets.|
|1 One real week|Controls, saving, trusted commands, one district, climate, inventory, first trade, farming, one neighbor, audio, assists|A newcomer can finish a paid delivery and explain tomorrow's tide without help. Reconnect a second device during harvest. Finish three saved days and load them on another client.|
|2 Village year|Establish first four chapters, skills, visitors, cooking, animals, wardrobe, festivals, residents and field guide|Walk a full seasonal cycle. Prove every required resource renews, weather detours work and each route offers a useful next task.|
|3 Outer river|C05–C09, quarry, household choice, fleet navigation, archive and guardian alternatives|Complete every branch with and without stressful play. Test migrations from the first week.|
|4 Homecoming|C10–C12, last three licenses, public works vote, garden legacy and mastery|Restore the last ferry, see consequences next year, then reopen all optional pursuits.|
|5 Qualification|Q01–Q12 and REL01–04|Long play, rights, usability, rollback, device budgets and independent review. Owner decides release.|

## Scope and staffing

The first playable slice isolates a field interaction from the meadow while the art direction is judged. Spend the next build on movement, stable saves and a single downstream consequence. Avoid producing thirty slight variants of an untested crop. Treat a chapter, its district, actors, sounds, economy, controls and recovery tests as one playtest candidate. Tiers can be prototyped separately, but a milestone cannot ship with a missing manual path. The chapter and tier numbers describe in-world order. Development prerequisites are about source availability.

For a new system add stable IDs, explicit dependency IDs, exclusive scope paths and an observable failure probe to work/jobs.json. Edit data JSON first, run python tools/check.py --write, review generated Markdown, then run python tools/check.py. Keep historical IDs and append migrations. Shared integrations require a scoped follow-up. Keep each job small enough to fail independently.
