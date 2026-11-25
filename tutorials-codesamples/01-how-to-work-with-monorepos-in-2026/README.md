# 01: How to work with monorepos in 2026

A small TypeScript monorepo taken through the whole packaging lifecycle with vlt: workspaces, linking, shared versions, running scripts, querying the graph, publishing, deploying, and shipping agent skills.

## Assets

- **Video:** _coming soon_ (YouTube)

## Folders

- [`_kickstarter`](./_kickstarter): where the video starts. The code and tests are written; nothing is wired together yet (no `vlt.json`, no `workspace:*` deps).
- [`final-project`](./final-project): the project after every step of the video ran on it, and nothing else. In the video an agent writes `logger` live, so yours may differ.

```text
apps/cli                  private app, logs formatted dates with logger
packages/logger           @erickwendel/logger, depends on date-util
packages/date-util        @erickwendel/date-util, depends on string-util
packages/string-util      @erickwendel/string-util
```

Every package ships an agent skill in `skills/<name>/SKILL.md`. The links to them, and to vlt's own skills from `@vltpkg/skills`, aren't committed: vlt creates them in `.claude/skills` and `.agents/skills` when you run `vlt install`, and gitignores them. `vlt skills list` shows all six.

## Run it

```bash
cd final-project
vlt install
vlr start
vlr test
vlr deploy
```

`start` runs the cli, `test` runs every package's tests, and `deploy` ships the cli with only its production dependencies to `dist/cli`.

## Follow along

You need Node.js 26+ (see `.nvmrc`) and vlt 1.8+ (`npm install -g vlt`). The code is TypeScript, run directly by Node (native type stripping): no build step.

1. Copy `_kickstarter` somewhere and `cd` into it.
2. Follow the video. Each step is a vlt command; `final-project` shows what you should end up with.
3. To publish, use your own registry and scope: rename `@erickwendel/*` to your scope, and replace `vlt registry main publish --recursive` with your registry alias, or add `--dry-run` to only see what would ship.
