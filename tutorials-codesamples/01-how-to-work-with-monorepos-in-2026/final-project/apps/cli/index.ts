#!/usr/bin/env node
import DateUtil, { type FormatResult } from '@erickwendel/date-util'
import logger from '@erickwendel/logger'

const print = (result: FormatResult) =>
  logger.info(typeof result === 'string' ? result : result.error)

print(DateUtil.formatDate(new Date('2026-11-18'), 'dd.mm.yyyy'))
print(DateUtil.formatString('2026-11-18', 'yyyy-mm-dd', 'dd-mm-yyyy'))
