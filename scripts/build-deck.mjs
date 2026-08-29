/**
 * Converts the source markdown deck (deck-source.md) into src/data/deck.json.
 *
 * Usage: node scripts/build-deck.mjs [sourceFile]
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const sourcePath = process.argv[2] ?? resolve(here, '../deck-source.md')
const outPath = resolve(here, '../src/data/deck.json')

const raw = readFileSync(sourcePath, 'utf8').replace(/\r\n/g, '\n')
const lines = raw.split('\n')

const FIELDS = ['Answer', 'Remember', 'Redirect', 'Why']

function cleanBlock(text) {
  return text
    .split('\n')
    .map((line) => line.replace(/^>\s?/, '').trimEnd())
    .join('\n')
    .replace(/\*\*/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/\n*-{3,}\s*$/, '')
    .trim()
}

function parseCardBody(body) {
  const card = {}
  const pattern = new RegExp(`^\\*\\*(${FIELDS.join('|')}):?\\*\\*\\s*$`)
  let current = null
  let buffer = []
  const flush = () => {
    if (current) card[current.toLowerCase()] = cleanBlock(buffer.join('\n'))
    buffer = []
  }
  for (const line of body.split('\n')) {
    const match = line.trim().match(pattern)
    if (match) {
      flush()
      current = match[1]
      continue
    }
    // Inline form: **Answer:** text
    const inline = line.trim().match(new RegExp(`^\\*\\*(${FIELDS.join('|')}):\\*\\*\\s+(.*)$`))
    if (inline) {
      flush()
      current = inline[1]
      buffer.push(inline[2])
      continue
    }
    if (current) buffer.push(line)
  }
  flush()
  return card
}

const cards = []
let section = 'Core'
let sectionOrder = 0
const sectionIndex = new Map()

const noteSection = (name) => {
  if (!sectionIndex.has(name)) sectionIndex.set(name, sectionOrder++)
  return name
}

function titleCase(heading) {
  return heading
    .replace(/DEVIN FLASHCARDS — SALES NAVIGATION VERSION/i, 'Core Thesis')
    .split(' ')
    .map((word) =>
      word.length > 2 && word === word.toUpperCase() && /[A-Z]/.test(word)
        ? word[0] + word.slice(1).toLowerCase()
        : word,
    )
    .join(' ')
    .replace(/Deepwiki/i, 'DeepWiki')
    .replace(/CvE/i, 'CVE')
    .trim()
}

// Split into blocks delimited by headings.
const blocks = []
let currentHeading = null
let currentLines = []
for (const line of lines) {
  const h1 = line.match(/^#\s+(.*)$/)
  const h2 = line.match(/^##\s+(.*)$/)
  const h3 = line.match(/^###\s+(.*)$/)
  if (h1 || h2 || h3) {
    if (currentHeading) blocks.push({ ...currentHeading, body: currentLines.join('\n') })
    currentHeading = { level: h1 ? 1 : h2 ? 2 : 3, title: (h1 ?? h2 ?? h3)[1].trim() }
    currentLines = []
  } else {
    currentLines.push(line)
  }
}
if (currentHeading) blocks.push({ ...currentHeading, body: currentLines.join('\n') })

let inReframes = false

for (const block of blocks) {
  if (block.level === 1) {
    if (/REFRAMES/i.test(block.title)) {
      inReframes = true
      section = noteSection('The 10 Reframes')
    } else if (/^The line to keep/i.test(block.title)) {
      inReframes = false
      section = noteSection('Closing Line')
    } else {
      inReframes = false
      section = noteSection(titleCase(block.title))
    }
    continue
  }

  if (inReframes && block.level === 3) {
    const from = block.body.match(/\*\*FROM:\*\*\s*(.*)/)
    const to = block.body.match(/\*\*TO:\*\*\s*(.*)/)
    const question = block.body.match(/^>\s*(.*)$/m)
    if (!from || !to) continue
    cards.push({
      id: `reframe-${block.title.replace(/\D/g, '') || cards.length}`,
      section,
      number: Number(block.title.replace(/\D/g, '')) || null,
      front: `Reframe: "${from[1].trim()}"`,
      answer: `Reframe to: ${to[1].trim()}`,
      remember: null,
      redirect: question ? question[1].replace(/\*\*/g, '').trim() : null,
      why: null,
    })
    continue
  }

  if (block.level === 2) {
    const match = block.title.match(/^(\d+)\.\s*(.*)$/)
    if (!match) continue
    const [, number, title] = match
    const parsed = parseCardBody(block.body)
    if (!parsed.answer) continue
    cards.push({
      id: `card-${number}`,
      section,
      number: Number(number),
      front:
        section === 'Buyers'
          ? `What does the ${title.replace(/\*\*/g, '').trim()} care about?`
          : title.replace(/\*\*/g, '').trim(),
      answer: parsed.answer,
      remember: parsed.remember ?? null,
      redirect: parsed.redirect ?? null,
      why: parsed.why ?? null,
    })
  }
}

const sections = [...sectionIndex.keys()].filter((name) =>
  cards.some((card) => card.section === name),
)

const deck = {
  title: 'Devin Flashcards — Sales Navigation',
  generatedFrom: 'deck-source.md',
  sections,
  cards,
}

writeFileSync(outPath, `${JSON.stringify(deck, null, 2)}\n`)
console.log(`Wrote ${cards.length} cards across ${sections.length} sections to ${outPath}`)
