import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import assert from 'node:assert/strict'

const read = file => readFileSync(file, 'utf8')
const catalog = read('README.md')
const skills = readdirSync('skills', { withFileTypes: true }).filter(item => item.isDirectory())
assert(skills.length, 'Empty catalog')
for (const { name } of skills) {
  assert.match(name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  const file = 'skills/' + name + '/SKILL.md'
  const header = read(file).split(/^---$/m)[1] || ''
  assert.equal(header.match(/^name: (.+)$/m)?.[1], name, file)
  assert.match(header, /^description: .+/m)
  const metadata = 'skills/' + name + '/agents/openai.yaml'
  if (existsSync(metadata)) {
    assert(read(metadata).includes('$' + name + ' '), 'Check skill invocation in ' + metadata)
  }
  assert(catalog.includes('(' + file + ')'), 'Missing catalog link for ' + name)
}

function checkLinks(file, seen = new Set()) {
  if (seen.has(file)) return
  seen.add(file)
  for (const [, href] of read(file).matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)) {
    if (/^https?:/.test(href)) continue
    const target = relative('.', resolve(dirname(file), href))
    assert(!target.startsWith('..') && statSync(target).isFile(), href)
    if (target.endsWith('.md')) checkLinks(target, seen)
  }
}
checkLinks('README.md')
console.log('Validated skills and linked files:', skills.length)
