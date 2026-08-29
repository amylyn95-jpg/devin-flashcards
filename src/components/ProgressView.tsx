import { useMemo, useRef, useState } from 'react'
import type { Session } from '../App'
import { masteryScore, sectionStats, studyStreak, toLocalDate, weakestCards } from '../srs'
import type { Deck, ProgressState } from '../types'

type Props = {
  deck: Deck
  state: ProgressState
  onStart: (session: Session) => void
  onReset: () => void
  onImport: (state: ProgressState) => void
}

export function ProgressView({ deck, state, onStart, onReset, onImport }: Props) {
  const [message, setMessage] = useState<string | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)

  const stats = useMemo(
    () => sectionStats(deck.cards, state).sort((a, b) => a.mastery - b.mastery),
    [deck, state],
  )
  const weak = useMemo(() => weakestCards(deck.cards, state, 10), [deck, state])
  const totalReviews = Object.values(state.cards).reduce((sum, card) => sum + card.reviews, 0)
  const streak = studyStreak(state)
  const last14 = useMemo(() => {
    const byDate = new Map(state.history.map((day) => [day.date, day.reviews]))
    const days: { date: string; reviews: number }[] = []
    for (let i = 13; i >= 0; i -= 1) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const key = toLocalDate(date)
      days.push({ date: key, reviews: byDate.get(key) ?? 0 })
    }
    return days
  }, [state.history])
  const maxReviews = Math.max(1, ...last14.map((day) => day.reviews))

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'devin-flashcards-progress.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  const importProgress = async (file: File) => {
    try {
      const parsed = JSON.parse(await file.text()) as ProgressState
      if (parsed.version !== 1 || typeof parsed.cards !== 'object') {
        setMessage('That file is not a progress export.')
        return
      }
      onImport({ version: 1, cards: parsed.cards, history: parsed.history ?? [] })
      setMessage('Progress imported.')
    } catch {
      setMessage('Could not read that file.')
    }
  }

  return (
    <div className="stack">
      <section className="hero">
        <div className="hero-stats">
          <div>
            <span className="stat-value">{totalReviews}</span>
            <span className="stat-label">Total reviews</span>
          </div>
          <div>
            <span className="stat-value">{streak}</span>
            <span className="stat-label">Day streak</span>
          </div>
          <div>
            <span className="stat-value">{weak.length}</span>
            <span className="stat-label">Shaky cards</span>
          </div>
        </div>
      </section>

      <section className="stack">
        <h2>Last 14 days</h2>
        <div className="spark">
          {last14.map((day) => (
            <span
              key={day.date}
              className="spark-bar"
              title={`${day.date}: ${day.reviews} reviews`}
              style={{ height: `${Math.max(4, (day.reviews / maxReviews) * 100)}%` }}
            />
          ))}
        </div>
      </section>

      <section className="stack">
        <h2>Concepts you haven’t grasped yet</h2>
        {weak.length === 0 ? (
          <p className="muted">
            Nothing flagged yet. Study a few cards and the ones you miss will show up here.
          </p>
        ) : (
          <>
            <ul className="weak-list">
              {weak.map((card) => {
                const progress = state.cards[card.id]
                return (
                  <li key={card.id}>
                    <span className="weak-front">{card.front}</span>
                    <span className="weak-meta">
                      {card.section} · missed {progress.lapses}× · mastery {masteryScore(progress)}%
                    </span>
                  </li>
                )
              })}
            </ul>
            <button
              type="button"
              className="primary"
              onClick={() => onStart({ label: 'Weakest cards', cards: weak })}
            >
              Drill these {weak.length}
            </button>
          </>
        )}
      </section>

      <section className="stack">
        <h2>Mastery by section</h2>
        <ul className="section-list">
          {stats.map((stat) => (
            <li key={stat.section}>
              <div className="section-row static">
                <span className="section-name">{stat.section}</span>
                <span className="bar">
                  <span className="bar-fill" style={{ width: `${stat.mastery}%` }} />
                </span>
                <span className="section-meta">
                  {stat.mastery}% · {stat.seen}/{stat.total} seen
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="stack">
        <h2>Your data</h2>
        <p className="muted">
          Progress is stored on this device only. Export it to move to another phone or laptop.
        </p>
        <div className="row">
          <button type="button" className="secondary" onClick={exportProgress}>
            Export progress
          </button>
          <button type="button" className="secondary" onClick={() => fileInput.current?.click()}>
            Import progress
          </button>
          <button
            type="button"
            className="secondary danger"
            onClick={() => {
              if (confirm('Erase all study progress on this device?')) {
                onReset()
                setMessage('Progress reset.')
              }
            }}
          >
            Reset progress
          </button>
        </div>
        <input
          ref={fileInput}
          type="file"
          accept="application/json"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file) void importProgress(file)
            event.target.value = ''
          }}
        />
        {message && <p className="muted">{message}</p>}
      </section>
    </div>
  )
}
