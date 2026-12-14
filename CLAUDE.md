# Claude Code notes for this repo

<!-- Maintainers: loads into every session. Keep it short; hard rules are enforced by hooks in .claude/settings.json. -->

## This repository is public and holds the writing only

It carries the profile page, the articles, their figures and figure scripts, and the Index card refresh. Backend and system work is never committed here.

Never commit:
- **Client documents:** invoices, payloads, contracts, fee schedules, client names with amounts, or bank details. The `No client documents` workflow blocks them under `templates/`.
- **Anything that points into the studio's own systems:** project or database identifiers, table or schema names, rule or decision codes, receipts, hashes, internal role names, private repository names, keys, session or checkpoint identifiers, record contents, page links or plan contents.

Articles describe the method, not the machinery.

## No new Markdown files

Notes, summaries, plans, handoffs, changelogs, READMEs and "docs" are not written as `.md` files unless the owner asks for that specific file in the chat.
- New `.md` files go only under `articles/` (the writing) or `examples/` (files an article ships). Editing an existing `.md` file is fine.
- Explanations and status go in the chat reply. Anything that must be kept goes to the studio record through the session protocol.
- Enforced by `.claude/hooks/no-new-md.mjs`. Do not get around it with a shell command, another extension or another folder.

## Studio session protocol

A session opened here may read and write the studio record; none of it is ever committed. When a chat touches KPHD work, open a studio session before the first substantive answer, look up records while working, and close it when done. These three calls run automatically, without asking. The full protocol lives in the studio's private rule book; follow it.

### Standing database lane

No yes is needed in the chat for:
- **Reading.**
- **Notebooks.** Plans, reports and studies the owner asks for are studio notebooks. A change is a new notebook whose name carries the version and date and whose description names the one it supersedes. Claude may delete a notebook, such as a superseded version, and logs each deletion on the session close.
- **Record writes.** Additive only: an insert, or an idempotent upsert through an existing governed function. Logged the same day on the session close: what changed, where, how to undo it.
- **Structure changes.** By named migration only, followed by a pull request to the private system repository.

Still the owner's alone:
- Deleting, truncating or dropping database records or tables. A hook (`.claude/hooks/guard-studio-sql.mjs`) refuses these on every SQL and migration call.
- Money and billing records, client contact, sends, publishing, moving authority between systems, and any ruling that names the owner.

Check the rulings on record before acting. If a ruling and this file disagree, the ruling wins; say so in the chat.

## Project plans

Each project's plans live in the studio record as notebooks, at two levels, so a long project never becomes one sheet nobody can read:
- **Master plan:** one short notebook per project. The objective, decisions that cross workflows, the list of workflows with their status, and a pointer to each workflow plan. No workflow detail.
- **Workflow plan:** one notebook per workflow. Its scope, steps, decisions, dependencies, risks and open questions.

Whenever a chat touches project work:
1. **Before planning,** read the master plan, then the plan for the workflow the work belongs to. If either is missing, draft it before proposing anything and say so in the chat.
2. **While working,** plan against the workflow plan. If the work departs from it, say so and write the new version.
3. **Before closing,** bring the workflow plan up to date: decisions made, what was verified, open questions, next steps. Touch the master only when something changed at project level.

Each fact lives in one place: a decision for one workflow sits in that workflow plan, and the master points to it.

Notion is a reading surface, not the record. Older plans still in Notion stay where they are; read them as history and carry forward what still holds into the new notebook. Nothing in Notion is deleted, and any Notion change needs explicit confirmation in the chat.

If the studio record cannot be reached, say so. Do not plan from memory as though the plan had been read.
