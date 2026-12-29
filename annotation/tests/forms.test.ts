import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { generate, parseBatch } from '../src/generate.ts'

const row = {
  id: 'one', text: '🍵 8 Mei </script><script>throw Error()</script>', masked: '🍵 [DATE]',
  register: 'formal', assignment: { domain: 'test', format: 'chat', action: 'cek', role: 'test' },
  spans: [{ start: 2, end: 7, action: 'mask', label: 'DATE' }]
}
function source(rows = [row, { ...row, id: 'two' }], alias = 'Demo') {
  return `const {alias, stage, rows} = ${JSON.stringify({ stage: 'rate', rows, alias })};`
}

test('rejects unsafe names, duplicate IDs, broken offsets and non-JSON input', () => {
  assert.throws(() => parseBatch(source([row], '../test')))
  assert.throws(() => parseBatch(source([row, row])))
  assert.throws(() => parseBatch(source([{ ...row, spans: [{ ...row.spans[0], end: 600 }] }])))
  assert.throws(() => parseBatch(source([{ ...row, spans: [...row.spans, ...row.spans] }])))
  assert.throws(() => parseBatch('const {alias, stage, rows} = {alias: alert()};'))
})

test('offline keyboard, validation, history, review and export', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'forms-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const input = join(dir, 'input.html')
  writeFileSync(input, source() + '\nthrow Error("input code ran")')
  const [demo] = generate(dir, [input])
  assert.throws(() => generate(dir, [input]), /EEXIST/)
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH })
  t.after(() => browser.close())
  const files = [demo, ...(process.env.FORMS ? ['R1', 'R2'].map(id => join(process.env.FORMS!, `${id}-rate.html`)) : [])]
  for (const path of files) {
    const page = await browser.newPage({ offline: true })
    page.setDefaultTimeout(4000)
    const errors: string[] = []
    page.on('pageerror', e => errors.push(e.message))
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: undefined })
      let time = 0
      performance.now = () => time
      document.addEventListener('advance', () => time += 2000)
    })
    await page.goto(pathToFileURL(path).href)
    const batch = await page.locator('#data').evaluate(el => JSON.parse(el.textContent!))
    const { alias, rows } = batch
    const click = (selector: string) => page.locator(selector).first().click()
    const checked = () => page.locator('input:checked').count()
    const press = (key: string) => page.keyboard.press(key)
    assert.equal(await checked(), 0)
    if (path === demo) assert.equal(await page.locator('#original mark').textContent(), '8 Mei')
    await page.evaluate(() => {
      for (const hidden of [true, false]) {
        document.dispatchEvent(new Event('advance'))
        Object.defineProperty(document, 'hidden', { configurable: true, value: hidden })
        document.dispatchEvent(new Event('visibilitychange'))
      }
    })
    await click('#next')
    assert.equal(await page.locator('.invalid').count(), 7)
    assert.equal(await page.locator('input:focus').getAttribute('name'), 'register_ok')
    await press('Space')
    await press('ArrowRight')
    await press('Control+z')
    assert.equal(await page.locator('input:checked').inputValue(), 'true')
    await press('Control+Shift+z')
    assert.equal(await page.locator('input:checked').inputValue(), 'false')
    await click('#undo')
    await click('#realistic label')
    assert.ok(await page.locator('#redo').isDisabled())
    for (const [i, message] of rows.entries()) {
      if (i === 1) {
        await click('#undo')
        assert.equal(await checked(), 6)
        await click('#redo')
        await click('#next')
      }
      for (const width of [1366, 375]) {
        await page.setViewportSize({ width, height: 768 })
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
        assert.ok(await page.locator('#original').evaluate((el, text) => el.textContent === text, message.text))
      }
      if (i % 2 === 0) await page.setViewportSize({ width: 1366, height: 768 })
      for (const field of await page.locator('.binary').all()) await field.locator('label').first().click()
      await click('.scale label:nth-child(4)')
      await click('#next')
    }
    assert.equal(await page.locator('#summary section').count(), rows.length)
    await click('#summary button')
    await click('#register_ok label:last-child')
    await click('#next')
    async function download() {
      const [file] = await Promise.all([page.waitForEvent('download'), click('#save')])
      assert.equal(file.suggestedFilename(), `${alias}-rate.jsonl`)
      return readFileSync(await file.path(), 'utf8')
    }
    const content = await download()
    assert.equal(content, await download())
    assert.equal(content, await page.locator('#backup').inputValue())
    assert.ok(content.endsWith('\n'))
    const records = content.trim().split('\n').map(line => JSON.parse(line))
    assert.deepEqual(records, rows.map(({ id }: { id: string }, i: number) => ({
      id, reviewer: alias, seconds: i ? 1 : 2, register_ok: i !== 0, realistic: true,
      labels_ok: true, boundaries_ok: true, no_residual_pii: true, negatives_ok: true, naturalness: 4
    })))
    await click('#copy')
    assert.match(await page.locator('#status').innerText(), /Ctrl\+C/)
    await click('#undo')
    await click('#next')
    assert.notEqual(await download(), content)
    assert.deepEqual(errors, [])
    await page.close()
  }
})
