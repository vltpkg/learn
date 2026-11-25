#!/usr/bin/env node
import DateUtil, { type FormatResult } from '../../packages/date-util/index.ts'
import logger from '../../packages/logger/index.ts'

const print = (result: FormatResult) =>
  logger.info(typeof result === 'string' ? result : result.error)

print(DateUtil.formatDate(new Date('2026-11-18'), 'dd/mm/yyyy'))
print(DateUtil.formatString('2026-11-18', 'yyyy-mm-dd', 'dd-mm-yyyy'))
