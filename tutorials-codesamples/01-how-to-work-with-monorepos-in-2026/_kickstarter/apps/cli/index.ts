#!/usr/bin/env node
import DateUtil from '../../packages/date-util/index.ts'

console.log(DateUtil.formatDate(new Date('2026-11-18'), 'dd/mm/yyyy'))
console.log(DateUtil.formatString('2026-11-18', 'yyyy-mm-dd', 'dd-mm-yyyy'))
