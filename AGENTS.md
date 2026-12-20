# Bellwater work rules

GitHub main is authoritative for accepted code, designs, dependencies, ownership and evidence. Spawn @zezima/game-110 is the development room. Read [README](README.md), [handoff](HANDOFF.md), [system index](work/README.md) and [workflow](book/coordination.md). Check branch, remotes and uncommitted changes in each checkout. Preserve parallel edits.

1. Pull GitHub with git pull --ff-only. Run python tools/board.py list. Pick one ready job. A missing job is never a free assignment.
2. Run python tools/board.py claim JOB codex or use savi for the Spawn editor. Wait for landed. Pull again. Verify ticket before editing and before each push. No offline work on an unclaimed job. Never rebase a losing claim.
3. Work only in the reserved paths and matching tests and evidence. Read Spawn AGENTS.md and spawn ref before runtime edits. Announce the job with spawn doing. Never overwrite a newer remote. No force pushes.
4. Run python tools/check.py, python tests/board_test.py and npm test when game tests exist. Include negative cases. Record exact revision, build, fixture, expected, observed, limitations and review type under evidence/JOB.md. Never include user data, credentials, source screenshots, chat or private captures.
5. Submit evidence on main. Move to review with the ticket. Keep paths locked until reviewed. Blocked work stays owned until explicitly handed back. Do not approve your own human review. Do not publish the game.

No GitHub write access inside Spawn? Work only from a reserved card in bellwater.txt addressed to you, and return a receipt through the Spawn git history. Never paste a GitHub credential into Spawn. No card means no edits.
