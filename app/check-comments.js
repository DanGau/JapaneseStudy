import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const COMMENTS = {
  css: /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|(?<comment>\/\*(?!!)[\s\S]*?\*\/)/g,
  html: /(?<comment><!--[\s\S]*?-->)/g,
  svg: /(?<comment><!--[\s\S]*?-->)/g,
  yml: /(?<comment>^\s*#.*)/gm,
  githook: /(?<comment>^\s*#(?!!).*)/gm,
}

const files = execSync('git ls-files --cached --others --exclude-standard ..', { encoding: 'utf8' }).trim().split('\n')
const found = files.flatMap((file) => {
  const pattern = COMMENTS[file.includes('.githooks/') ? 'githook' : file.split('.').pop()]
  if (!pattern) return []
  const text = readFileSync(file, 'utf8')
  return [...text.matchAll(pattern)].filter((m) => m.groups.comment).map((m) => `${file}:${text.slice(0, m.index).split('\n').length} ${m[0].trim()}`)
})

if (found.length) {
  console.error(`No code comments. Use a clearer name, or put the fact in docs/.\n${found.join('\n')}`)
  process.exit(1)
}
