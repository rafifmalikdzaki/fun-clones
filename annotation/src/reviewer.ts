import type { Batch } from './generate.ts'

const $ = (id: string) => document.getElementById(id)!
const button = (id: string) => $(id) as HTMLButtonElement
function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = '') {
  const node = document.createElement(tag)
  node.textContent = text
  node.className = className
  return node
}

const { alias, rows }: Batch = JSON.parse($('data').textContent!)
const filename = `${alias}-rate.jsonl`
const actions = { mask: 'Samarkan', retain: 'Biarkan • entitas', negative: 'Biarkan • pengecoh' }
const prompts = {
  register_ok: 'Apakah tingkat formalitas sesuai dengan gaya yang diminta?',
  realistic: 'Apakah situasi, istilah, dan informasi yang dibagikan wajar untuk konteks ini?',
  labels_ok: 'Apakah jenis setiap entitas tepat dan semua entitas yang perlu ditandai sudah tercakup?',
  boundaries_ok: 'Apakah batas setiap tanda tepat, tanpa karakter yang hilang atau berlebih?',
  no_residual_pii: 'Setelah penyamaran, apakah semua informasi pribadi yang perlu dilindungi sudah tersembunyi?',
  negatives_ok: 'Apakah semua pengecoh aman dibiarkan terlihat? Pilih Ya jika tidak ada pengecoh.',
  naturalness: 'Seberapa alami bahasa pesan asli?'
}
type Key = keyof typeof prompts
type Value = boolean | number
const keys = Object.keys(prompts) as Key[]
const scale = ['Sulit dipahami', 'Janggal', 'Cukup wajar', 'Lancar', 'Sangat alami seperti tulisan penutur asli']
const answers = rows.map((): Partial<Record<Key, Value>> => ({}))
const count = (index: number) => Object.keys(answers[index]).length
let current = 0
$('who').textContent = `Penilai ${alias}`
$('filename').textContent = filename

function showMessage() {
  const { assignment: a, register, text, masked, spans } = rows[current]
  const context = [`Gaya: ${register}`, `Bidang: ${a.domain}`, `Peran: ${a.role}`, `Tujuan: ${a.action}`, `Format: ${a.format}`]
  $('context').replaceChildren(...context.map(item => element('span', item)))
  $('masked').textContent = masked
  const chars = Array.from(text)
  $('original').replaceChildren()
  $('spans').textContent = spans.length ? '' : 'Tidak ada tanda.'
  let offset = 0
  for (const { start, end, label, action } of spans) {
    const value = chars.slice(start, end).join('')
    const mark = element('mark', value, action)
    mark.title = `${label} · ${actions[action]} [${start}, ${end})`
    $('original').append(chars.slice(offset, start).join(''), mark)
    const line = element('div', '', 'row')
    line.append(element('mark', label, action), element('strong', value), actions[action], element('code', `[${start}, ${end})`))
    $('spans').append(line)
    offset = end
  }
  $('original').append(chars.slice(offset).join(''))
}

function makeField(key: Key, index: number) {
  const numeric = key === 'naturalness'
  const field = element('div', '', numeric ? 'question scale' : 'question binary')
  field.id = key
  field.setAttribute('role', 'radiogroup')
  field.setAttribute('aria-required', 'true')
  const prompt = element('p', prompts[key])
  prompt.id = `${key}-prompt`
  field.setAttribute('aria-labelledby', prompt.id)
  const choices = element('div', '', 'choices')
  const values = numeric ? [1, 2, 3, 4, 5] : [true, false]
  for (const value of values) {
    const input = element('input')
    input.type = 'radio'
    input.name = key
    input.value = String(value)
    input.onchange = () => record(key, value)
    const label = element('label')
    const caption = element('span')
    if (typeof value === 'number') caption.append(element('b', String(value)), scale[value - 1])
    else caption.textContent = value ? 'Ya' : 'Tidak'
    label.append(input, caption)
    choices.append(label)
  }
  const warning = element('span', 'Pilih satu jawaban.', 'warning')
  warning.id = `${key}-warning`
  field.setAttribute('aria-describedby', warning.id)
  field.append(element('span', String(index + 1), 'number'), prompt, choices, warning)
  return field
}
$('questions').replaceChildren(...keys.map(makeField))

let validating = false
function refresh() {
  const answered = count(current)
  $('count').textContent = `${answered} / ${keys.length} dijawab`
  $('track').replaceChildren(...rows.map((_, i) =>
    element('i', '', count(i) === keys.length ? 'done' : i === current ? 'current' : '')))
  for (const key of keys) {
    const value = answers[current][key]
    const invalid = validating && value === undefined
    const field = $(key)
    field.classList.toggle('answered', value !== undefined)
    field.classList.toggle('invalid', invalid)
    field.setAttribute('aria-invalid', String(invalid))
    $(`${key}-warning`).hidden = !invalid
    for (const radio of field.querySelectorAll('input')) radio.checked = radio.value === String(value)
  }
  $('error').textContent = validating && answered < keys.length ? `${keys.length - answered} belum dijawab` : ''
  $('notice').hidden = !!$('error').textContent
  button('undo').disabled = !past.length
  button('redo').disabled = !future.length
}

function focusField(key: Key) {
  const field = $(key)
  const input = field.querySelector<HTMLInputElement>('input:checked') ?? field.querySelector('input')!
  input.focus({ preventScroll: true })
  field.scrollIntoView({ block: 'center' })
}

type Change = { index: number; key: Key; before?: Value; after: Value }
const past: Change[] = []
const future: Change[] = []
function record(key: Key, after: Value) {
  past.push({ index: current, key, before: answers[current][key], after })
  future.length = 0
  answers[current][key] = after
  refresh()
}

function restore(redo: boolean) {
  const change = (redo ? future : past).pop()
  if (!change) return
  const destination = redo ? past : future
  destination.push(change)
  const { index, key, before, after } = change
  if (!redo && before === undefined) delete answers[index][key]
  else answers[index][key] = redo ? after : before
  if (screenName !== 'editor' || current !== index) navigate('editor', index)
  else refresh()
  focusField(key)
}
$('undo').onclick = () => restore(false)
$('redo').onclick = () => restore(true)
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'z') {
    event.preventDefault()
    restore(event.shiftKey)
  }
})

type Screen = 'editor' | 'summary' | 'export'
let screenName: Screen = 'editor'
let began: number | null = null
const seconds = rows.map(() => 0)
function clock() {
  const now = performance.now()
  if (began !== null) seconds[current] += (now - began) / 1000
  began = screenName === 'editor' && !document.hidden ? now : null
}
document.addEventListener('visibilitychange', clock)

const save = $('save') as HTMLAnchorElement
const backup = $('backup') as HTMLTextAreaElement
save.download = filename
let reviewing = false
function navigate(screen: Screen, index = current) {
  if (screenName === 'export') {
    URL.revokeObjectURL(save.href)
    save.href = '#'
    backup.value = $('status').textContent = ''
  }
  screenName = screen
  clock() // Charge the previous message before changing the index.
  current = index
  validating = false
  if (screen === 'summary') reviewing = true
  const editing = screen === 'editor'
  $('editor').hidden = !editing
  $('summary').hidden = screen !== 'summary'
  $('export').hidden = screen !== 'export'
  $('title').textContent = editing ? 'Periksa usulan penyamaran' : screen === 'summary' ? 'Tinjau jawaban' : 'Simpan jawaban'
  $('position').textContent = editing ? `Pesan ${index + 1} dari ${rows.length}` : `${rows.length} pesan`
  button('back').disabled = editing && index === 0
  $('back').textContent = editing ? 'Kembali' : screen === 'summary' ? 'Ubah jawaban' : 'Tinjau lagi'
  $('next').hidden = !editing
  $('next').textContent = reviewing || index === rows.length - 1 ? 'Tinjau jawaban' : 'Lanjut →'
  save.hidden = editing
  save.textContent = screen === 'export' ? 'Unduh lagi' : 'Unduh jawaban'
  if (editing) {
    showMessage()
    document.querySelector('aside')!.scrollTop = 0
  }
  if (screen === 'summary') showSummary()
  refresh()
  $('title').focus({ preventScroll: true })
  window.scrollTo(0, 0)
}

function showSummary() {
  $('summary').replaceChildren(element('h2', 'Periksa sebelum mengunduh'))
  rows.forEach((row, i) => {
    const section = element('section')
    const line = element('div', '', 'row between')
    const edit = element('button', 'Ubah')
    edit.setAttribute('aria-label', `Ubah pesan ${i + 1}`)
    edit.onclick = () => navigate('editor', i)
    line.append(element('strong', `Pesan ${i + 1} · ${row.assignment.domain}`), edit)
    const details = element('details')
    const labels = keys.map(key => {
      const value = answers[i][key]
      return typeof value === 'boolean' ? value ? 'Ya' : 'Tidak' : String(value)
    })
    details.append(element('summary', labels.join(' · ')))
    keys.forEach((key, j) => {
      const prompt = element('p', prompts[key])
      prompt.append(element('strong', ` — ${labels[j]}`))
      details.append(prompt)
    })
    section.append(line, details)
    $('summary').append(section)
  })
}

function validate(all: boolean) {
  const index = all ? answers.findIndex((_, i) => count(i) !== keys.length) : current
  if (index < 0) return true
  const missing = keys.find(key => answers[index][key] === undefined)
  if (!missing) return true
  if (index !== current || screenName !== 'editor') navigate('editor', index)
  validating = true
  refresh()
  focusField(missing)
  return false
}
$('next').onclick = () => {
  if (!validate(false)) return
  if (!reviewing && current < rows.length - 1) navigate('editor', current + 1)
  else if (validate(true)) navigate('summary')
}
$('back').onclick = () => {
  if (screenName === 'export') navigate('summary')
  else navigate('editor', screenName === 'summary' ? current : current - 1)
}
save.onclick = event => {
  if (!validate(true)) return event.preventDefault()
  if (screenName === 'export') return
  navigate('export')
  const lines = answers.map((answer, i) => JSON.stringify({
    id: rows[i].id, reviewer: alias, seconds: Math.max(1, Math.round(seconds[i])), ...answer
  }))
  backup.value = lines.join('\n') + '\n'
  save.href = URL.createObjectURL(new Blob([backup.value], { type: 'application/x-ndjson;charset=utf-8' }))
  $('instructions').textContent = `Periksa folder unduhan untuk ${filename}. Jika berkas tidak ada, klik Unduh lagi atau salin seluruh jawaban ke editor teks biasa dan simpan sebagai ${filename} (UTF-8). Kirim berkas secara pribadi ke koordinator. Jangan tutup tab sebelum berkas tersimpan.`
}
$('copy').onclick = async () => {
  backup.select()
  try {
    await navigator.clipboard.writeText(backup.value)
    $('status').textContent = `Tersalin. Simpan sebagai ${filename}`
  } catch {
    $('status').textContent = 'Tekan Ctrl+C atau ⌘C untuk menyalin.'
  }
}
window.onbeforeunload = event => {
  event.preventDefault()
  event.returnValue = ''
}
navigate('editor')
