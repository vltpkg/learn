import StringUtil from '@erickwendel/string-util'

const availableFormats = {
  'dd-mm-yyyy': '$<day>-$<month>-$<year>',
  'dd/mm/yyyy': '$<day>/$<month>/$<year>',
  'yyyy-mm-dd': '$<year>-$<month>-$<day>',
  'yyyy/mm/dd': '$<year>/$<month>/$<day>',
  'dd.mm.yyyy': '$<day>.$<month>.$<year>',
}

export type DateFormat = keyof typeof availableFormats
export type FormatResult = string | { error: string }

const yyyymmdd = /(?<year>\d{4}).(?<month>\d{2}).(?<day>\d{2})/g
const ddmmyyyy = /(?<day>\d{2}).(?<month>\d{2}).(?<year>\d{4})/g

// formats starting with the year read as yyyy?mm?dd, the rest as dd?mm?yyyy
const toDateExp = (format: DateFormat) => (format.startsWith('yyyy') ? yyyymmdd : ddmmyyyy)

const isAvailable = (format: string): format is DateFormat =>
  Object.hasOwn(availableFormats, format)

export default class DateUtil {
  static formats = Object.keys(availableFormats) as DateFormat[]

  static formatDate(date: Date, format: string): FormatResult {
    if (!isAvailable(format)) {
      return { error: `the format ${format} is not available yet :(` }
    }
    const isoDate = date.toISOString().slice(0, 10)
    return isoDate.replace(yyyymmdd, availableFormats[format])
  }

  static formatString(dateStr = '', currentFormat = '', expectedFormat = ''): FormatResult {
    if (StringUtil.isEmpty(dateStr)) {
      return { error: 'your text is empty' }
    }
    if (!isAvailable(currentFormat)) {
      return { error: `the format ${currentFormat} is not available yet :(` }
    }
    if (!isAvailable(expectedFormat)) {
      return { error: `the format ${expectedFormat} is not available yet :(` }
    }
    const isoDate = StringUtil.removeEmptySpaces(dateStr).replace(
      toDateExp(currentFormat),
      '$<year>-$<month>-$<day>',
    )
    return DateUtil.formatDate(new Date(isoDate), expectedFormat)
  }
}
