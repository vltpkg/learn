import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import logger from './index.ts'

describe('logger.info', () => {
  it('prints the message prefixed with the date as dd/mm/yyyy', (t) => {
    const log = t.mock.method(console, 'log', () => {})
    logger.info('server started', new Date('2026-11-18'))
    assert.deepEqual(log.mock.calls[0].arguments, ['[18/11/2026] server started'])
  })

  it("uses today's date by default", (t) => {
    const log = t.mock.method(console, 'log', () => {})
    logger.info('hello')
    assert.match(log.mock.calls[0].arguments[0], /^\[\d{2}\/\d{2}\/\d{4}\] hello$/)
  })
})
