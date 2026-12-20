# Two editors, one ledger

GitHub main at [Dirkei/bellwater](https://github.com/Dirkei/bellwater) controls assignments and accepted Bellwater source. Spawn main is a separate history containing the playable development room and its existing meadow. A change there can be visible before acceptance. Keep experimental code opt-in. Only reviewed Bellwater files belong under game/ on GitHub. Never mirror accounts, generated platform files, private chat, the old avatar, or the entire Spawn tree.

## Starting a session

Read both remotes, git status -sb and git worktree list. Stop on overlapping user changes. In the GitHub clone run the following.

```
git pull --ff-only
python tools/check.py
python tools/board.py list
python tools/board.py claim JOB codex
git pull --ff-only
python tools/board.py verify JOB codex TICKET
```

Replace JOB, actor and TICKET with live values. The tool works from a clean temporary clone of origin/main. It checks prerequisites, one active job per actor and overlap of reserved paths, then makes a normal fast-forward push. Two writers from the same base cannot both win. A rejection ends the attempt even on unrelated work. Fetch, inspect and choose again. If connectivity fails after sending, list before retrying. A ticket identifies one claim generation and is public. Only authorized writers may change main. Advisory locks cannot prevent a person from bypassing the workflow. No silent expiry. After 24 hours without progress ask the owner to reconcile both histories, save partial work and explicitly release the old ticket before reassigning.

## Development room

Fetch Spawn main into its own clone. Read AGENTS.md, architecture.txt, spawn ref and the matching topic. Run spawn doing with the job and scope. In git, game/bellwater/foo.js maps to bellwater/foo.js. A root integration change such as world.yml requires its own reservation. Test with spawn preview. Check for other builders before pushing and verify the ticket again. Merge concurrent edits intentionally. A push to Spawn main updates dev. Publication is separate and requires the owner.

**Savi with no authenticated GitHub client** works from a card issued by a GitHub writer after a successful claim for savi. It contains the ID, owner, ticket, path, brief, test and source revision. The writer runs python tools/bridge.py card SPAWN_CLONE JOB TICKET, checks the diff and pushes bellwater.txt to Spawn. Savi checks that card before each edit, writes only the named file, tests, then replaces the final RECEIPT line with a short public result. A stale, absent or submitted card grants no new work. Do not reissue until the original card is retired. New assignment requires a new GitHub claim.

A GitHub writer pulls both remotes, inspects the Spawn diff and executes python tools/bridge.py collect SPAWN_CLONE JOB TICKET. This copies the explicitly scoped text files and receipt to the GitHub checkout for review and testing. No untrusted code is executed by the bridge. Inspect provenance, paths, public suitability, claimed results, and git diff. Commit and push only reviewed paths. Retire the card by replacing it with a no-active-card notice on Spawn. A writer with direct access uses the same board and evidence rules. This is a manual, reviewed transfer. No background writer, shared password, automatic acceptance or assumption of Savi network access.

## Closing work

Include the GitHub source revision or file digest, Spawn commit, repro, expected and observed result, known gaps and review type in evidence/JOB.md. Run the checks before pushing. After the evidence lands, use the following operations, pulling after each.

```
python tools/board.py submit JOB OWNER TICKET evidence/JOB.md
python tools/board.py return JOB OWNER TICKET "specific defect"
python tools/board.py accept JOB OWNER TICKET evidence/REVIEW.md
python tools/board.py release JOB OWNER TICKET "handoff reason"
```

Return or accept after review. Release only for abandoned or reassigned work, with preserved partial changes. The OWNER argument is the original actor even when the reviewer runs the command. Review is a human process where the developer or owner inspects the evidence. Do not mark a human gate passed on automated results. File changes outside a reservation need a newly scoped job. Separate branches can prepare a review, but claims always land on main first. Roll back a bad integration with a new revert on each affected history and reopen follow-up work. Never rewind a shared branch.
