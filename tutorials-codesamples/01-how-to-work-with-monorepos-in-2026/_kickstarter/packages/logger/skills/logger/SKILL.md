---
name: logger
description: Log messages prefixed with the date using @erickwendel/logger. Use when code needs to print a log line, replace console.log in an app, or show when something happened.
---

# logger

`@erickwendel/logger` prints a message prefixed with the date in `dd/mm/yyyy`, like `[18/11/2026] server started`. Use it instead of `console.log` for log lines.

## When to use

- Printing log lines from an app or script.
- Replacing `console.log` calls so every line shows the date.

## Instructions

1. Import the default export: `import logger from '@erickwendel/logger'`. The package is TypeScript, run by Node's native type stripping.
2. Call `logger.info(message)`. It prints `[dd/mm/yyyy] message` with today's date. Pass a `Date` as the second argument to log a different day: `logger.info('done', new Date('2026-11-18'))`.
3. `message` must be a string. `@erickwendel/date-util` methods return a string or `{ error: string }`, so unwrap the result before logging it.
4. The date format is fixed to `dd/mm/yyyy`. Don't pass a format.
5. In this monorepo, depend on it with `workspace:*`: `vlt install -w <workspace> '@erickwendel/logger@workspace:*'`.
