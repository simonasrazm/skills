import {expect, test} from 'bun:test'
import {summary} from './change-summary'

const mixed = [['code', 2, 30, 7], ['test', 1, 7, 3], ['document', 1, 95, 0]]
test('groups verified changes and labels mixed units in place', () => {
  expect(summary(mixed, 'plain')).toBe('3 files +30 -7 lines | Tests +7 -3 lines | 1 document +95 -0 words')
  expect(summary([['test', 1, 8, 0], ['code', 1, 6, 4], ['code', 1, 6, 4], ['test', 1, 8, 0]], 'plain'))
    .toBe('4 files +12 -8 | Tests +16 -0')
  expect(summary([['test', 1, 0, 7]], 'plain')).toBe('1 file +0 -0 | Tests +0 -7')
  expect(summary([['code', 1, 12, 0]], 'plain')).toBe('1 file +12 -0 | Tests +0 -0')
  expect(summary([['skill', 2, 46, 12]], 'plain')).toBe('2 skills +46 -12 words')
})
test('keeps verified counts without inventing unknown totals', () => {
  expect(summary([], 'plain')).toBe('')
  expect(summary([['code', 1], ['test', 1]], 'plain')).toBe('2 files')
  expect(summary([['code', 1], ['code', 1, 5, 2], ['test', 1, 0, 2]], 'plain')).toBe('3 files | Tests +0 -2')
  expect(summary([['document', 1]], 'plain')).toBe('1 document')
})
test('uses the entire signed number for color in both supported media', () => {
  const skill = [['skill', 1, 22, 40]]
  expect(summary(skill, 'chat')).toBe(String.raw`\( \textcolor{#9CA3AF}{\text{1 skill}}\;\textcolor{#34C77B}{\text{+22}}\;\textcolor{#F06464}{\text{-40}}\;\textcolor{#9CA3AF}{\text{words}} \)`)
  expect(summary(skill, 'ansi')).toBe('\x1b[90m1 skill\x1b[0m \x1b[32m+22\x1b[0m \x1b[31m-40\x1b[0m \x1b[90mwords\x1b[0m')
  expect(summary([], 'chat')).toBe('')
  expect(summary(mixed, 'chat')).toContain(String.raw`\textcolor{#9CA3AF}{\text{Tests}}\;\textcolor{#34C77B}{\text{+7}}\;\textcolor{#F06464}{\text{-3}}`)
})
test('rejects invalid or incomplete inputs', () => {
  for (const bad of [null, [null], [['other', 1]], [['code', 1, 2]], [['code', 0]], [['test', 1, -1, 0]],
    [['skill', 1.5]], [['document', 1, '1', 1]], [['code', Number.MAX_SAFE_INTEGER], ['test', 1]]])
    expect(() => summary(bad, 'plain')).toThrow()
  expect(() => summary([], 'html')).toThrow()
})
test('command checks every byte of the proposed summary against the verified rows', () => {
  const run = (...args: string[]) => Bun.spawnSync([process.execPath, import.meta.dir + '/change-summary.ts', ...args], {stdin: Buffer.from(JSON.stringify(mixed))})
  const result = run('chat')
  const s = summary(mixed, 'chat')
  expect(result.stdout.toString()).toBe(s + '\n')
  expect(run('chat', s).exitCode).toBe(0)
  for (const bad of [s.slice(0,-3) + ' +999 \\)', s + '\nextra', s.replace('34C77B', 'F06464'), s.replace('+30','+31'), ''])
    expect(run('chat', bad).exitCode).toBe(1)
})

test('a lone partial count never implies zero lines in the other role', () => {
  expect(summary([['code', 2]], 'plain')).toBe('2 files')
  expect(summary([['test', 1]], 'plain')).toBe('1 file')
  expect(summary([['code', 1, 3, 0], ['test', 1]], 'plain')).toBe('2 files +3 -0')
  expect(summary([['code', 1, 0, 0], ['skill', 1, 0, 4], ['document', 2, 4, 0]], 'plain'))
    .toBe('1 file +0 -0 lines | Tests +0 -0 lines | 1 skill +0 -4 words | 2 documents +4 -0 words')
  expect(() => summary([['test', 1, Number.MAX_SAFE_INTEGER, 0], ['test', 1, 1, 0]], 'chat')).toThrow()
})
test('validates role names and totals at numeric boundaries', () => {
  expect(() => summary([[['code'], 1, 0, 0]], 'plain')).toThrow()
  expect(summary([['code', 1], ['code', 1, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER]], 'plain')).toBe('2 files')
})
test('accepts verified and partial batches in every medium', () => {
  for (const mode of ['chat', 'plain', 'ansi']) {
    expect(() => summary(mixed, mode)).not.toThrow()
    expect(() => summary([['code', 1], ['code', 1, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER]], mode)).not.toThrow()
  }
})

test('optional reporting emits only verified output and leaves delivery independent', () => {
  const script = import.meta.dir + '/change-summary.sh'
  const run = (input: string, path = process.env.PATH) => {
    const result = Bun.spawnSync([script, 'chat'], {stdin: Buffer.from(input), env: {...process.env, PATH: path}})
    expect(result.exitCode).toBe(0)
    expect(result.stderr.length).toBe(0)
    return result.stdout.toString()
  }
  const input = JSON.stringify(mixed)
  expect(run(input, '')).toBe('')
  expect(run('{')).toBe('')
  if (Bun.which('timeout')) {
    expect(run(input)).toBe(summary(mixed, 'chat') + '\n')
    const large = Array(100_000).fill(['code', 1, 1, 1])
    expect(run(JSON.stringify(large))).toBe(summary(large, 'chat') + '\n')
  }
})

test.skipIf(!Bun.which('timeout'))('patch totals use exact or inferred roles independently of the caller directory', () => {
  const change = (path: string) => `--- a/${path}\n+++ b/${path}\n@@ -1 +1,2 @@\n-old\n+one\n+two\n`
  const patch = ['src/contest.js', 'Tests/a', 'b.test.js', 'ViewTests.swift', 'checks/one case'].map(change).join('')
  const run = (input: string, ...args: string[]) => {
    const result = Bun.spawnSync(['./change-summary.sh', 'plain', ...args],
      {cwd: import.meta.dir, stdin: Buffer.from(input)})
    expect(result.exitCode).toBe(0)
    expect(result.stderr.length).toBe(0)
    return result.stdout.toString()
  }
  expect(run(patch, '--patch', 'checks/one case')).toBe('5 files +8 -4 | Tests +2 -1\n')
  expect(run(patch, '--by-name')).toBe('5 files +4 -2 | Tests +6 -3\n')
  expect(run(patch, '--by-name', 'checks/one case')).toBe('5 files +2 -1 | Tests +8 -4\n')
  expect(run(patch, '--patch', 'missing')).toBe('')
  expect(run(patch, '--by-name', 'missing')).toBe('')
  expect(run(patch + patch, '--patch')).toBe('')
})
