# AGENTS.md

Notes for AI agents working in this repo. Read this first.

## What this is

A static SvelteKit site that browses an archive of FiveThirtyEight content. The
site is in `web/`, and a small Cloudflare worker that caches thumbnails is in
`workers/thumb-cache/`.

**The Python data pipeline is retired.** There is no Python in this repo, and you
should not add it back unless the owner asks. The published data in
`web/static/data/` is now the source of truth. To see or restore the old code,
use the tag `python-pipeline-final` and read
[docs/python-pipeline.md](docs/python-pipeline.md) first: the tag alone cannot
rebuild the data.

## Maintenance policy

- Change things only when something needs fixing.
- Dependabot opens security fixes only. Do not add routine version updates.
- Never merge automatically. A merge to `main` that touches `web/` or
  `workers/` redeploys the live site or worker, so the owner approves it.

## Commands

```sh
make install   # install the site's packages
make dev       # run the site locally
make check     # type-check the site
make build     # build the site into web/build/
make verify    # check and build, as CI does
```

## Hard rules

1. Never print or commit credentials or `.env` files.
2. Do not delete or rewrite `data/*.csv` or `web/static/data/`. They cannot be
   rebuilt from this repo.
3. Do not edit `site.yaml` or `thumb-worker.yaml` casually: they deploy.
