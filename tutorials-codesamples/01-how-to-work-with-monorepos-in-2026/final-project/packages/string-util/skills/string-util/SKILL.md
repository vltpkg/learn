---
name: string-util
description: Check for empty strings and strip whitespace with @erickwendel/string-util. Use when code needs to know if a string is empty or remove every space, tab or newline from a string.
---

# string-util

`@erickwendel/string-util` has two string helpers. Use them instead of writing the same checks by hand.

## When to use

- Checking whether a string is empty before parsing it.
- Removing every whitespace character from user input, like `' 1 9 9 0 '` → `'1990'`.

## Instructions

1. Import the default export: `import StringUtil from '@erickwendel/string-util'`. The package is TypeScript, run by Node's native type stripping.
2. `StringUtil.isEmpty(str)` returns `true` only for `''`. A string with only spaces is not empty: call `removeEmptySpaces` first if that matters.
3. `StringUtil.removeEmptySpaces(str)` removes every whitespace character (`\s`), not just the ends. Use `str.trim()` when you only want the ends trimmed.
4. In this monorepo, depend on it with `workspace:*`: `vlt install -w <workspace> '@erickwendel/string-util@workspace:*'`.
