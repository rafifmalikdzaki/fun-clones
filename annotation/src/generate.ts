import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

type Span = { start: number; end: number; label: string; action: 'mask' | 'negative' | 'retain' }
type Row = {
  id: string; text: string; masked: string; register: string; spans: Span[]
  assignment: { domain: string; role: string; action: string; format: string }
}
export type Batch = { alias: string; stage: 'rate'; rows: Row[] }

function check(ok: unknown, reason: string): asserts ok {
  if (!ok) throw new Error(reason)
}

export function parseBatch(html: string): Batch {
  const matches = [...html.matchAll(/^\s*const\s+\{\s*alias,\s*stage,\s*rows\s*\}\s*=\s*(\{.*\});\s*$/gm)]
  check(matches.length === 1, 'Expected one rating payload')
  let batch: Batch
  try {
    batch = JSON.parse(matches[0][1])
  } catch {
    throw new Error('Invalid rating JSON')
  }
  const text = (s: unknown) => typeof s === 'string' && s.trim().length > 0
  check(batch.stage === 'rate' && typeof batch.alias === 'string' && /^[\w-]+$/.test(batch.alias), 'Invalid stage or reviewer')
  check(Array.isArray(batch.rows) && batch.rows.length, 'Missing messages')
  const ids = new Set<string>()
  for (const [i, row] of batch.rows.entries()) {
    const a = row?.assignment
    const error = `Invalid message ${i + 1}`
    check(a && [row.id, row.text, row.masked, row.register, a.domain, a.role, a.action, a.format].every(text), error)
    check(!ids.has(row.id) && Array.isArray(row.spans), error)
    ids.add(row.id)
    const length = Array.from(row.text).length
    let offset = 0
    for (const span of row.spans.sort((x, y) => x?.start - y?.start)) {
      check(span && text(span.label) && ['mask', 'negative', 'retain'].includes(span.action)
        && Number.isInteger(span.start) && Number.isInteger(span.end)
        && offset <= span.start && span.start < span.end && span.end <= length, `${error}: invalid span`)
      offset = span.end
    }
  }
  return batch
}

export function generate(directory: string, inputs: string[]) {
  check(directory && inputs.length, 'Usage: pnpm generate OUTPUT_DIR INPUT.html [...]')
  const batches = inputs.map(path => parseBatch(readFileSync(path, 'utf8')))
  check(new Set(batches.map(b => b.alias)).size === batches.length, 'Duplicate reviewer')
  const source = (name: string) => readFileSync(new URL(name, import.meta.url), 'utf8')
  const template = source('template.html')
  const script = stripTypeScriptTypes(source('reviewer.ts'))
  mkdirSync(directory, { recursive: true, mode: 0o700 })
  return batches.map(batch => {
    const output = join(directory, `${batch.alias}-rate.html`)
    const json = JSON.stringify(batch).replaceAll('<', '\\u003c')
    const html = template.replace('/* reviewer */', () => script).replace('<!-- data -->', () => json)
    writeFileSync(output, html, { flag: 'wx', mode: 0o600 })
    return output
  })
}

if (resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  for (const output of generate(process.argv[2], process.argv.slice(3))) console.log(output)
}
