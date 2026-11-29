# America in Numbers

A national statistics site for the United States, built for make.fun's
[best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
bounty. Population, economy, work, health and all fifty states — every figure
with its official source and year (Census Bureau, BEA, BLS, CDC).

Static files under `app/`, no build step and no network requests: open
`app/index.html` through any static server. `node serve.ts` serves it locally;
`node main.ts` hands the entry in (copies `app/` and `screenshots/` out and
writes the dossier).

[![Built with my agent on make.fun](https://img.shields.io/badge/Built%20with%20my%20agent%20on-make.fun-6C4DF6)](https://make.fun/r/3ccwy03x)

## License

MIT
