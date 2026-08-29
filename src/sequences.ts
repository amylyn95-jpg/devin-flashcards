import type { Card, Deck } from './types'

/**
 * The order concepts come up in a customer conversation, following the meta-memory model:
 * current state → gap → consequence → required capabilities → Devin → proof → metrics → expansion.
 */
const MEETING_FLOW_ORDER = [
  'Meeting Flow',
  'Core Thesis',
  'Competitive',
  'Objections',
  'DeepWiki / Context',
  'Knowledge / Playbooks',
  'Multi-agent',
  'Multi-player',
  'Fusion / Multi-model',
  'Devbox / Environment',
  'Devin Review',
  'Use Cases',
  'Value / Proof',
  'Buyers',
  'Pilot',
  'Your Universal Rescue Cards',
  'The 10 Reframes',
]

function bySections(deck: Deck, order: string[]): Card[] {
  const rank = new Map(order.map((section, index) => [section, index]))
  const fallback = order.length
  return [...deck.cards].sort((a, b) => {
    const sectionDiff = (rank.get(a.section) ?? fallback) - (rank.get(b.section) ?? fallback)
    if (sectionDiff !== 0) return sectionDiff
    return (a.number ?? 0) - (b.number ?? 0)
  })
}

/** Teaching order: the deck as written, section by section. */
export function learnInOrder(deck: Deck): Card[] {
  return bySections(deck, deck.sections)
}

/** The order these come up with a customer. */
export function meetingFlow(deck: Deck): Card[] {
  return bySections(deck, MEETING_FLOW_ORDER)
}

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
