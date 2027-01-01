# fakethirtyeight

The old [fivethirtyeight.com](https://fivethirtyeight.com/) was taken offline by
its corporate owners. This repo serves a browse and search site for an archive of
what it published, at [fivethirtyeightindex.com](https://fivethirtyeightindex.com).

The archive was built mostly from the [Wayback Machine](https://web.archive.org/)
by a Python pipeline that is now retired. See
[docs/python-pipeline.md](docs/python-pipeline.md).

| Part | Path |
|---|---|
| Site (SvelteKit) | `web/` |
| Published data the site is built from | `web/static/data/` |
| Thumbnail cache worker | `workers/thumb-cache/` |
| Harvested source data, kept for the record | `data/` |

## Run it

```sh
make install
make dev
```

The site deploys to GitHub Pages when `web/` changes on `main`.

## License

MIT
