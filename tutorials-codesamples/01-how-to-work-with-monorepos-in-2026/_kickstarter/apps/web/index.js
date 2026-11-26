import DateUtil from '../../packages/date-util/index.ts'
import logger from '../../packages/logger/index.ts'

const input = document.querySelector('#date')
const table = document.querySelector('#formats')

function render() {
  const date = input.value || new Date().toISOString().slice(0, 10)
  logger.info(`showing ${date} in every format`)
  table.replaceChildren()
  for (const format of DateUtil.formats) {
    const result = DateUtil.formatString(date, 'yyyy-mm-dd', format)
    const row = table.insertRow()
    row.insertCell().textContent = format
    row.insertCell().textContent = typeof result === 'string' ? result : result.error
  }
}

input.addEventListener('input', render)
render()
