import DateUtil from '@erickwendel/date-util'

const today = new Date()
const table = document.querySelector('#formats')

for (const format of DateUtil.formats) {
  const result = DateUtil.formatDate(today, format)
  const row = table.insertRow()
  row.insertCell().textContent = format
  row.insertCell().textContent = typeof result === 'string' ? result : result.error
}
