# The retired Python pipeline

The Python code that built this site's data was removed in January 2027. The site
is now maintained on its own. The last commit with the pipeline is tagged
`python-pipeline-final`.

## What the tag holds, and what it does not

**In the tag:** the code, its tests, `pyproject.toml`, `uv.lock`, the old README
and guides, and the tracked inputs `data/enriched.csv` and `data/feed-*.csv`
(which are also still on `main`).

**Not in the tag, and never in git:** most of the pipeline's working files, such
as `data/curated.csv`, `data/index.csv`, the CDX shards, and the image, embed,
dataset and podcast logs. **Checking out the tag is therefore not enough to
rebuild the site data.** `build-site-data` stops without `data/curated.csv`, and
other site files need the upload and reference logs.

If you have those files on another machine, keep them. Without them, you would
have to run the crawl again, which takes many hours of requests to the Wayback
Machine and may not produce the same results. Do not run it and overwrite
`web/static/data/` without comparing the output with what is published.

## Look at or restore the old code

Read one file without changing anything:

```sh
git fetch --tags
git show python-pipeline-final:src/fakethirtyeight/site_data.py
```

Work with the whole project, in a separate folder:

```sh
git worktree add ../fivethirtyeightindex-pipeline python-pipeline-final
cd ../fivethirtyeightindex-pipeline
uv sync --all-groups --locked
uv run fakethirtyeight --help
```

Bring the code back into `main`, on a new branch:

```sh
git switch -c restore-pipeline origin/main
git checkout python-pipeline-final -- src tests scripts pyproject.toml uv.lock .python-version MANIFEST.in .github/workflows/continuous-deployment.yaml
```

The old dependencies will have known security problems by then. Update them
before running anything that reads pages or files from the internet, and restore
the Python entry in `.github/dependabot.yml`.

## Correcting data without the pipeline

Edit the files in `web/static/data/` by hand. A record can appear in more than
one file (for example `articles.json` and `articles.csv`), and the counts in the
`*-meta.json` files must still match. Then run `make build`.
