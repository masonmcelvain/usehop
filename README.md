[![Format](https://github.com/masonmcelvain/usehop/actions/workflows/format.yml/badge.svg)](https://github.com/masonmcelvain/usehop/actions/workflows/format.yml)
[![Build](https://github.com/masonmcelvain/usehop/actions/workflows/build.yml/badge.svg)](https://github.com/masonmcelvain/usehop/actions/workflows/build.yml)

The landing page for [Hop](https://github.com/masonmcelvain/hop), served at
[usehop.app](https://usehop.app). It is a single static page: `index.html`
styled with Tailwind (`src/styles.css`), with static files in `public/`. It is
hosted on Cloudflare Workers as an assets-only Worker, managed with the
[`cf` CLI](https://www.npmjs.com/package/cf).

## Developing

```bash
pnpm install
pnpm dev
```

Then open the URL it prints. Changes to `index.html` and `src/styles.css`
reload automatically.

## Building and deploying

`pnpm build` (`cf build`) builds the page with Vite into
`.cloudflare/output`. `pnpm run deploy` (`cf deploy`; plain `pnpm deploy` is a built-in pnpm command) builds and uploads it.
`cloudflare.config.ts` names the Worker and attaches the `usehop.app` custom
domain, which `cf deploy` applies.

Workers Builds deploys pushes to `main`. Pushes to other branches get a
Preview at `<branch>-usehop.masonmcelvain.workers.dev`.

Log in once with `pnpm cf auth login`, and check with `pnpm cf auth whoami`.
