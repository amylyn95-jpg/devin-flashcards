export type Card = {
  id: string
  section: string
  number: number | null
  front: string
  /** The teaching layer: what this actually means, in plain English. */
  explanation: string | null
  answer: string
  remember: string | null
  redirect: string | null
  why: string | null
}

export type Deck = {
  title: string
  generatedFrom: string
  sections: string[]
  cards: Card[]
}

export type Grade = 'again' | 'hard' | 'good' | 'easy'

export type CardProgress = {
  /** SM-2 ease factor. */
  ease: number
  /** Days until the next review. */
  interval: number
  /** Number of consecutive successful reviews. */
  streak: number
  reviews: number
  lapses: number
  /** ISO timestamp of the next due date. */
  due: string
  lastReviewed: string | null
  lastGrade: Grade | null
}

export type StudyDay = {
  /** YYYY-MM-DD in local time. */
  date: string
  reviews: number
}

export type ProgressState = {
  version: 1
  cards: Record<string, CardProgress>
  history: StudyDay[]
}
