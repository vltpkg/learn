import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import DateUtil from '@erickwendel/date-util'

const port = Number(process.env.PORT ?? 3000)
const template = await readFile(new URL('./index.html', import.meta.url), 'utf8')

const rows = (date: Date) =>
  DateUtil.formats
    .map((format) => {
      const result = DateUtil.formatDate(date, format)
      const text = typeof result === 'string' ? result : result.error
      return `<tr><td>${format}</td><td>${text}</td></tr>`
    })
    .join('\n      ')

createServer((_request, response) => {
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
  response.end(template.replace('{{rows}}', rows(new Date())))
}).listen(port, () => console.log(`web: http://localhost:${port}`))
