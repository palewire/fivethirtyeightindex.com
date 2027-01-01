# Repository instructions

Read and follow [`AGENTS.md`](../AGENTS.md). It is the single source of truth
for how to work in this repository. If this file and `AGENTS.md` disagree,
`AGENTS.md` wins.

- This is a static site. The Python pipeline is retired; do not add Python back.
- Run `make verify` before you finish.
- Make small, focused changes.
- Never commit `.env` files or credentials. Ask a person before publishing,
  tagging, releasing, or deploying anything.

When reviewing a pull request, use the `code-review` agent skill in
`.github/skills/`.
