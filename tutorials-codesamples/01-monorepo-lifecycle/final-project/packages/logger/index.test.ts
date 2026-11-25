import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import Logger from './index.ts'
import type { DateFormat } from '@erickwendel/date-util'

describe('Logger.line', () => {
  it('prefixes the message with the date as dd/mm/yyyy by default', () => {
    assert.equal(
      Logger.line('server started', new Date('2026-11-18')),
      '[18/11/2026] server started',
    )
  })

  it('uses the format it is given', () => {
    assert.equal(
      Logger.line('server started', new Date('2026-11-18'), 'yyyy-mm-dd'),
      '[2026-11-18] server started',
    )
  })

  it('throws for an unknown format', () => {
    assert.throws(() => Logger.line('hi', new Date('2026-11-18'), 'M-Y' as DateFormat), {
      message: 'the format M-Y is not available yet :(',
    })
  })
})

describe('Logger.log', () => {
  it('prints the line with console.log', (t) => {
    const log = t.mock.method(console, 'log', () => {})
    Logger.log('server started', new Date('2026-11-18'))
    assert.deepEqual(log.mock.calls[0].arguments, ['[18/11/2026] server started'])
  })
})
