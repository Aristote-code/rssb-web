# RSSB public website

Before doing anything in this repository, read these, in order:

1. `docs/handover/HANDOVER.md`: what the project is, where it stands, the owner's standing instructions, the decisions already made, and where everything lives.
2. `docs/BRIEF.md`: the design direction. It is binding.
3. `AGENTS.md`: the RSSB design-system rules for any UI work.

The full record of what the owner asked for and what Claude answered is in `docs/handover/CONVERSATION.md`. Read it when you need the reason behind a decision.

Rules that always apply here:

- Never invent a fact, number, quote or name. Site content comes only from the RSSB content library in `research/content/topics/` (see `research/README.md`); every figure carries its date and source.
- Never machine-translate Kinyarwanda.
- Every push to `main` deploys to the public site. Use a branch for anything the owner has not seen.
