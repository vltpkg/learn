# 01: How to work with monorepos in 2026

A small TypeScript monorepo taken through package management with vlt: workspaces, linking apps to local packages, deploying each app on its own, shared versions, querying the dependency graph, and shipping agent skills.

## Assets

- **Video:** _coming soon_ (YouTube)

## Folders

- [`_kickstarter`](./_kickstarter): where the video starts. All the code is written. The three packages already depend on each other with `workspace:*`, but there are no workspaces yet. The cli imports the packages through relative paths (`../../packages/date-util/index.ts`), which breaks as soon as you deploy it, and the web page only shows `hello world`.
- [`final-project`](./final-project): the project after every step of the video ran on it, and nothing else.

```text
apps/cli                  private app, prints dates with date-util and logger
apps/web                  private app, a static page (index.html + index.js, Vite) that shows a date in every format
packages/logger           @erickwendel/logger, depends on date-util
packages/date-util        @erickwendel/date-util, depends on string-util
packages/string-util      @erickwendel/string-util
```

Every package ships an agent skill in `skills/<name>/SKILL.md`. vlt links each one, plus vlt's own skills from `@vltpkg/skills`, into `.claude/skills` and `.agents/skills` when you run `vlt install`. The links point into `node_modules`, so vlt gitignores them: on GitHub those folders only hold that `.gitignore`. `vlt skills list` shows all six.

## Run it

```bash
cd final-project
vlt install
vlr start:cli
vlr start:web
vlr --recursive --if-present test
vlt deploy -w apps/cli dist/apps/cli
```

`start:cli` runs the cli, `start:web` serves the page with Vite on http://localhost:5173, and the deploy ships the cli with only the packages it uses.

## Follow along

You need Node.js 26+ (see `.nvmrc`) and vlt 1.8+ (`npm install -g vlt`). The code is TypeScript, run directly by Node (native type stripping): no build step.

1. Copy `_kickstarter` somewhere and `cd` into it.
2. Follow the video. Each step is a vlt command; `final-project` shows what you should end up with.
