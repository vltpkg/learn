import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import DateUtil from './index.ts'

describe('DateUtil.formatDate', () => {
  it('returns an error for an unknown format', () => {
    assert.deepEqual(DateUtil.formatDate(new Date('1990-03-01'), 'dd-M-Y'), {
      error: 'the format dd-M-Y is not available yet :(',
    })
  })

  it('formats as dd-mm-yyyy', () => {
    assert.equal(DateUtil.formatDate(new Date('1990-12-01'), 'dd-mm-yyyy'), '01-12-1990')
  })

  it('formats as dd/mm/yyyy', () => {
    assert.equal(DateUtil.formatDate(new Date('1995-06-22'), 'dd/mm/yyyy'), '22/06/1995')
  })

  it('formats as yyyy-mm-dd', () => {
    assert.equal(DateUtil.formatDate(new Date('1995-06-22'), 'yyyy-mm-dd'), '1995-06-22')
  })

  it('formats as dd.mm.yyyy', () => {
    assert.equal(DateUtil.formatDate(new Date('1995-06-22'), 'dd.mm.yyyy'), '22.06.1995')
  })
})

describe('DateUtil.formatString', () => {
  it('returns an error for an empty string', () => {
    assert.deepEqual(DateUtil.formatString(''), { error: 'your text is empty' })
  })

  it('returns an error for an unknown current format', () => {
    assert.deepEqual(DateUtil.formatString('1990-april-01', 'yyy-M-dd'), {
      error: 'the format yyy-M-dd is not available yet :(',
    })
  })

  it('returns an error for an unknown expected format', () => {
    assert.deepEqual(DateUtil.formatString('1990-01-01', 'yyyy-mm-dd', 'dd/M/yyyy'), {
      error: 'the format dd/M/yyyy is not available yet :(',
    })
  })

  it('converts yyyy-mm-dd to dd-mm-yyyy', () => {
    assert.equal(DateUtil.formatString('1990-01-01', 'yyyy-mm-dd', 'dd-mm-yyyy'), '01-01-1990')
  })

  it('ignores spaces in the input', () => {
    assert.equal(
      DateUtil.formatString(' 1 9 9 0 / 0 7 / 0 1 ', 'yyyy/mm/dd', 'dd/mm/yyyy'),
      '01/07/1990',
    )
  })

  it('converts dd/mm/yyyy to yyyy-mm-dd', () => {
    assert.equal(
      DateUtil.formatString('0 1/ 08/ 1 9 9 0 ', 'dd/mm/yyyy', 'yyyy-mm-dd'),
      '1990-08-01',
    )
  })

  it('converts dd.mm.yyyy to yyyy-mm-dd', () => {
    assert.equal(DateUtil.formatString('22.06.1995', 'dd.mm.yyyy', 'yyyy-mm-dd'), '1995-06-22')
  })
})
