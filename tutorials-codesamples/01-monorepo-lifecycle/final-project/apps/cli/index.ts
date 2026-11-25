#!/usr/bin/env node
import DateUtil from '@erickwendel/date-util'
import Logger from '@erickwendel/logger'

console.log(DateUtil.formatDate(new Date('2026-11-18'), 'dd.mm.yyyy'))
console.log(DateUtil.formatString('2026-11-18', 'yyyy-mm-dd', 'dd-mm-yyyy'))
Logger.log('dates printed', new Date('2026-11-18'))
