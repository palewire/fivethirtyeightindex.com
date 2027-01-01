# Contributing

This is a static SvelteKit site, maintained when something needs fixing. The
Python pipeline that built its data is retired; see
[docs/python-pipeline.md](docs/python-pipeline.md).

```sh
make install
make dev      # local server
make verify   # type-check and build, as CI does
```

Data corrections are made by editing `web/static/data/` directly.

A merge to `main` that touches `web/` deploys the live site.
