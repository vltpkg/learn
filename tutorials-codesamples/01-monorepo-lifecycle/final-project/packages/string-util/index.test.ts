import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import StringUtil from './index.ts'

describe('StringUtil', () => {
  it('isEmpty returns true for an empty string', () => {
    assert.equal(StringUtil.isEmpty(''), true)
  })

  it('isEmpty returns false for a non-empty string', () => {
    assert.equal(StringUtil.isEmpty('not_empty'), false)
  })

  it('removeEmptySpaces strips every whitespace character', () => {
    assert.equal(StringUtil.removeEmptySpaces(' H e l l o W o r l d '), 'HelloWorld')
  })
})
