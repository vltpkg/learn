---
name: date-util
description: Format dates and convert date strings with @erickwendel/date-util. Use when code needs to print a Date as dd-mm-yyyy, dd/mm/yyyy, yyyy-mm-dd, yyyy/mm/dd or dd.mm.yyyy, or convert a date string from one of those formats to another.
---

# date-util

`@erickwendel/date-util` formats dates in four fixed formats. Use it instead of writing date formatting by hand or adding another date library.

## When to use

- Printing a `Date` in a human format (logs, CLI output, reports).
- Converting a date string from one supported format to another.

## Instructions

1. Import the default export: `import DateUtil from '@erickwendel/date-util'`. The package is TypeScript (run by Node's native type stripping) and also exports the types `DateFormat` and `FormatResult`.
2. Only these formats exist: `dd-mm-yyyy`, `dd/mm/yyyy`, `yyyy-mm-dd`, `yyyy/mm/dd`, `dd.mm.yyyy`. `DateUtil.formats` lists them. Never pass any other format string.
3. Format a `Date` with `DateUtil.formatDate(date, format)`. It reads the date in UTC (`toISOString()`), so pass dates that are correct in UTC.
4. Convert a string with `DateUtil.formatString(dateStr, currentFormat, expectedFormat)`. Spaces inside `dateStr` are ignored.
5. Neither method throws. They return `FormatResult`: a string, or on bad input an object `{ error: string }`. Check for it before using the result:

   ```js
   const result = DateUtil.formatDate(new Date(), 'dd/mm/yyyy')
   if (typeof result !== 'string') throw new Error(result.error)
   ```

6. In this monorepo, depend on it with `workspace:*`: `vlt install -w <workspace> '@erickwendel/date-util@workspace:*'`.
