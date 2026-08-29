/**
 * Converts the source markdown deck (deck-source.md) plus the teaching layer
 * (deck-teaching.md: explanations, rewritten cards and the meeting-flow cards)
 * into src/data/deck.json.
 *
 * Usage: node scripts/build-deck.mjs [sourceFile] [teachingFile]
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const sourcePath = process.argv[2] ?? resolve(here, '../deck-source.md')
const teachingPath = process.argv[3] ?? resolve(here, '../deck-teaching.md')
const outPath = resolve(here, '../src/data/deck.json')

const raw = readFileSync(sourcePath, 'utf8').replace(/\r\n/g, '\n')
const lines = raw.split('\n')

const FIELDS = ['Front', 'Explanation', 'Answer', 'Remember', 'Redirect', 'Why']
const MEETING_FLOW = 'Meeting Flow'

function cleanBlock(text) {
  return text
    .split('\n')
    .map((line) => line.replace(/^>\s?/, '').trimEnd())
    .join('\n')
    .replace(/\*\*/g, '')
    .replace(/\n{3,}/g, '\n\n')
    // Unwrap the source's hard line breaks so paragraphs reflow to the screen width.
    .replace(/([^\n])\n(?!\n)(?!\s*(?:[-*>]\s|\d+[.)]\s))/g, '$1 ')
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

function splitBlocks(text) {
  const blocks = []
  let currentHeading = null
  let currentLines = []
  for (const line of text.split('\n')) {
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
  return blocks
}

const blocks = splitBlocks(lines.join('\n'))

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
      explanation: null,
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
      explanation: null,
      answer: parsed.answer,
      remember: parsed.remember ?? null,
      redirect: parsed.redirect ?? null,
      why: parsed.why ?? null,
    })
  }
}

// Teaching layer: explanations and rewritten cards keyed by card number, plus the
// meeting-flow cards, which are prepended so they are taught first.
const teachingRaw = readFileSync(teachingPath, 'utf8').replace(/\r\n/g, '\n')
const flowCards = []
let inFlow = false
let inOverrides = false

for (const block of splitBlocks(teachingRaw)) {
  if (block.level === 1) {
    inFlow = /^MEETING FLOW$/i.test(block.title)
    inOverrides = /^CARD OVERRIDES$/i.test(block.title)
    continue
  }
  if (block.level !== 2) continue
  const parsed = parseCardBody(block.body)

  if (inFlow) {
    flowCards.push({
      id: `flow-${flowCards.length + 1}`,
      section: MEETING_FLOW,
      number: flowCards.length + 1,
      front: `Meeting flow — ${block.title}: what are you doing at this step?`,
      explanation: parsed.explanation ?? null,
      answer: parsed.answer,
      remember: parsed.remember ?? null,
      redirect: parsed.redirect ?? null,
      why: parsed.why ?? null,
    })
    continue
  }

  if (!inOverrides) continue
  const number = Number(block.title.trim())
  const card = cards.find((entry) => entry.id === `card-${number}`)
  if (!card) throw new Error(`deck-teaching.md refers to unknown card ${block.title}`)
  for (const field of FIELDS) {
    const key = field.toLowerCase()
    if (parsed[key]) card[key] = parsed[key]
  }
}

if (flowCards.length) {
  noteSection(MEETING_FLOW)
  cards.unshift(...flowCards)
}

const missingExplanations = cards.filter(
  (card) => !card.explanation && card.section !== 'The 10 Reframes',
)
if (missingExplanations.length) {
  console.warn(
    `Warning: ${missingExplanations.length} cards have no explanation: ${missingExplanations
      .map((card) => card.id)
      .join(', ')}`,
  )
}

const sections = [MEETING_FLOW, ...sectionIndex.keys()].filter(
  (name, index, all) => all.indexOf(name) === index && cards.some((card) => card.section === name),
)

const deck = {
  title: 'Devin Flashcards — Sales Navigation',
  generatedFrom: 'deck-source.md + deck-teaching.md',
  sections,
  cards,
}

writeFileSync(outPath, `${JSON.stringify(deck, null, 2)}\n`)
console.log(`Wrote ${cards.length} cards across ${sections.length} sections to ${outPath}`)
