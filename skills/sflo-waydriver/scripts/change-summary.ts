import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'

type Role = 'code' | 'test' | 'skill' | 'document'
type Totals = {count: number, added: number, removed: number, known: boolean}

function total(rows: unknown) {
  const empty = (): Totals => ({count: 0, added: 0, removed: 0, known: true})
  const groups = {code: empty(), test: empty(), skill: empty(), document: empty()}
  if (!Array.isArray(rows)) throw Error('Expected change rows')
  for (const row of rows) {
    if (!Array.isArray(row) || ![2, 4].includes(row.length) ||
        typeof row[0] !== 'string' || !Object.hasOwn(groups, row[0]) ||
        !row.slice(1).every(n => Number.isSafeInteger(n) && n >= 0) || row[1] === 0)
      throw Error('Expected [role, count] or [role, count, additions, deletions]')
    const [role, count, added = 0, removed = 0] = row
    const g = groups[role as Role]
    g.count += count
    g.added += added
    g.removed += removed
    g.known &&= row.length === 4
    if (![g.count, g.added, g.removed].every(Number.isSafeInteger)) throw Error('Total too large')
  }
  return groups
}

export function summary(rows: unknown, mode: string) {
  const {code, test, skill, document} = total(rows)
  const files = code.count + test.count
  if (!Number.isSafeInteger(files)) throw Error('File count too large')
  const parts: string[] = []
  function group(label: string, g: Totals, unit = '') {
    if (parts.length) parts.push('|')
    parts.push(label)
    if (g.known) {
      parts.push('+' + g.added, '-' + g.removed)
      if (unit) parts.push(unit)
    }
  }
  const label = (n: number, noun: string) => n + ' ' + noun + (n === 1 ? '' : 's')
  if (files) {
    const unit = skill.count || document.count ? 'lines' : ''
    if (code.count || test.known) group(label(files, 'file'), code, unit)
    else parts.push(label(files, 'file'))
    if (test.known && (test.count || code.known)) group('Tests', test, unit)
  }
  if (skill.count) group(label(skill.count, 'skill'), skill, 'words')
  if (document.count) group(label(document.count, 'document'), document, 'words')
  if (mode === 'plain') return parts.join(' ')
  if (mode !== 'ansi' && mode !== 'chat') throw Error('Expected plain, ansi or chat')
  if (!parts.length) return ''
  if (mode === 'chat') {
    const body = parts.join(' ').replace(/[^+-]+|\+(\d+) -(\d+)/g, (text, added, removed) =>
      added ? '{\\color{limegreen}+' + added + '}\\;{\\color{red}-' + removed + '}' : '\\text{' + text + '}')
    return '\\(\\color{gray}' + body + '\\)'
  }
  return parts.map(part => {
    const index = part.startsWith('+') ? 1 : part.startsWith('-') ? 2 : 0
    return '\x1b[' + [90, 32, 31][index] + 'm' + part + '\x1b[0m'
  }).join(' ')
}

const byName = process.argv[2] === '--by-name'
if (import.meta.main && (byName || process.argv[2] === '--patch')) {
  const tests = new Set(process.argv.slice(3))
  // Git filters patch paths to the current subdirectory even in statistics mode.
  const stats = execFileSync('git', ['-C', '/', 'apply', '--numstat', '-z'], {
    stdio: ['inherit', 'pipe', 'inherit'], encoding: 'utf8'
  })
  const seen = new Set<string>()
  const rows = stats.split('\0').filter(Boolean).map(record => {
    const [added, removed, ...path] = record.split('\t')
    const name = path.join('\t')
    if (seen.has(name)) throw Error('Repeated patch path')
    seen.add(name)
    const inferred = byName && (/(?:^|[._/-])tests?(?:[._/-]|$)/i.test(name) || /Tests?[./]/.test(name))
    const role = tests.delete(name) || inferred ? 'test' : 'code'
    return added === '-' ? [role, 1] : [role, 1, Number(added), Number(removed)]
  })
  if (tests.size) throw Error('Test path absent from patch')
  console.log(JSON.stringify(rows))
} else if (import.meta.main) {
  const [mode, proposed, ...extra] = process.argv.slice(2)
  if (extra.length) throw Error('Usage: change-summary.ts MODE [proposed-line] < rows.json')
  const line = summary(JSON.parse(readFileSync(0, 'utf8')), mode)
  if (proposed !== undefined) {
    if (proposed !== line) {
      console.error('Summary mismatch. Expected ' + JSON.stringify(line))
      process.exitCode = 1
    }
  } else if (line) console.log(line)
}
