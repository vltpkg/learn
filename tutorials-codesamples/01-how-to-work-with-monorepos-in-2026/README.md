# 01: How to work with monorepos in 2026

A small TypeScript monorepo taken through the whole packaging lifecycle with vlt: workspaces, linking, shared versions, running scripts, querying the graph, publishing, deploying, and shipping agent skills.

## Assets

- **Video:** _coming soon_ (YouTube)

## Folders

- [`_kickstarter`](./_kickstarter): where the video starts. `date-util` and `string-util` are written with their tests, the `web` app (`index.html` + `index.js`) only shows `hello world` (`npm run start:web` runs Vite through `npx`, so nothing needs installing yet), and the cli prints dates (`npm start`) by importing `date-util` through a relative path, `../../packages/date-util/index.ts`, the same way `date-util` reaches `string-util`. That works in the repo but breaks as soon as you copy the cli out to deploy it. Nothing is wired together yet (no `vlt.json`, no `workspace:*` deps).
- [`final-project`](./final-project): the project after every step of the video ran on it, and nothing else. In the video an agent writes `logger` live, so yours may differ.

```text
apps/cli                  private app, logs formatted dates with logger
apps/web                  private app, a static page (index.html + index.js, Vite) that shows a date in every format and logs with logger
packages/logger           @erickwendel/logger, depends on date-util
packages/date-util        @erickwendel/date-util, depends on string-util
packages/string-util      @erickwendel/string-util
```

Every package ships an agent skill in `skills/<name>/SKILL.md`. vlt links each one, plus vlt's own skills from `@vltpkg/skills`, into `.claude/skills` and `.agents/skills` when you run `vlt install`. The links point into `node_modules`, so vlt gitignores them: on GitHub those folders only hold that `.gitignore`. `vlt skills list` shows all six.

## Run it

```bash
cd final-project
vlt install
vlr start
vlr start:web
vlr test
vlr deploy:cli
vlr deploy:web
```

`start` runs the cli and `start:web` serves the page with Vite on http://localhost:5173. `test` runs every package's tests. The two apps share `date-util`, but each deploys its own way: `deploy:cli` ships the cli with `logger`, `date-util` and `string-util` to `dist/cli`, ready for Node. `deploy:web` builds the page first, so `date-util` is bundled in and stays a devDependency, and ships only the static files to `dist/web`.

## Follow along

You need Node.js 26+ (see `.nvmrc`) and vlt 1.8+ (`npm install -g vlt`). The code is TypeScript, run directly by Node (native type stripping): no build step.

1. Copy `_kickstarter` somewhere and `cd` into it.
2. Follow the video. Each step is a vlt command; `final-project` shows what you should end up with.
3. To publish, use your own registry and scope: rename `@erickwendel/*` to your scope, and replace `vlt registry main publish --recursive` with your registry alias, or add `--dry-run` to only see what would ship.
