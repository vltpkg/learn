import DateUtil, { type DateFormat } from '@erickwendel/date-util'

export default class Logger {
  static line(message: string, date = new Date(), format: DateFormat = 'dd/mm/yyyy'): string {
    const stamp = DateUtil.formatDate(date, format)
    if (typeof stamp !== 'string') {
      throw new Error(stamp.error)
    }
    return `[${stamp}] ${message}`
  }

  static log(message: string, date?: Date, format?: DateFormat): void {
    console.log(Logger.line(message, date, format))
  }
}
