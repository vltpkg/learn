import DateUtil from '@erickwendel/date-util'

const logger = {
  info(message: string, date = new Date()): void {
    const stamp = DateUtil.formatDate(date, 'dd/mm/yyyy')
    if (typeof stamp !== 'string') {
      throw new Error(stamp.error)
    }
    console.log(`[${stamp}] ${message}`)
  },
}

export default logger
