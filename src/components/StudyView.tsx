import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Session } from '../App'
import { masteryScore } from '../srs'
import type { Card, Grade, ProgressState } from '../types'

type Props = {
  session: Session
  state: ProgressState
  onGrade: (card: Card, grade: Grade) => void
  onDone: () => void
}

const GRADES: { grade: Grade; label: string; hint: string }[] = [
  { grade: 'again', label: 'Again', hint: 'Missed it — show again this session' },
  { grade: 'hard', label: 'Hard', hint: 'Got it, but slowly' },
  { grade: 'good', label: 'Good', hint: 'Solid' },
  { grade: 'easy', label: 'Easy', hint: 'Instant recall' },
]

export function StudyView({ session, state, onGrade, onDone }: Props) {
  const [queue, setQueue] = useState<Card[]>(session.cards)
  const [revealed, setRevealed] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [answered, setAnswered] = useState(0)

  const card = queue[0]
  const progress = card ? state.cards[card.id] : undefined

  const handleGrade = useCallback(
    (grade: Grade) => {
      if (!card) return
      onGrade(card, grade)
      setAnswered((count) => count + 1)
      setRevealed(false)
      setShowHint(false)
      setQueue((current) => {
        const [head, ...rest] = current
        // "Again" cards go back into the same session so you actually re-learn them.
        return grade === 'again' ? [...rest, head] : rest
      })
    },
    [card, onGrade],
  )

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault()
        setRevealed(true)
        return
      }
      if (!revealed) return
      const index = Number(event.key)
      if (index >= 1 && index <= 4) handleGrade(GRADES[index - 1].grade)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [revealed, handleGrade])

  const total = session.cards.length
  const percent = useMemo(
    () => (total === 0 ? 100 : Math.round(((total - queue.length) / total) * 100)),
    [total, queue.length],
  )

  if (!card) {
    return (
      <div className="stack done">
        <h2>Session complete</h2>
        <p>
          You answered {answered} card{answered === 1 ? '' : 's'} in “{session.label}”.
        </p>
        <button type="button" className="primary big" onClick={onDone}>
          Back to study menu
        </button>
      </div>
    )
  }

  return (
    <div className="stack">
      <div className="session-head">
        <button type="button" className="link" onClick={onDone}>
          ← Exit
        </button>
        <span className="session-label">{session.label}</span>
        <span className="session-count">{queue.length} left</span>
      </div>
      <div className="bar thin">
        <span className="bar-fill" style={{ width: `${percent}%` }} />
      </div>

      <article className="card">
        <div className="card-section">{card.section}</div>
        <h2 className="card-front">{card.front}</h2>

        {!revealed && (
          <>
            {showHint && card.remember && <p className="hint">Hint: {card.remember}</p>}
            <div className="card-actions">
              {card.remember && !showHint && (
                <button type="button" className="secondary" onClick={() => setShowHint(true)}>
                  Show hint
                </button>
              )}
              <button type="button" className="primary big" onClick={() => setRevealed(true)}>
                Show answer
              </button>
            </div>
          </>
        )}

        {revealed && (
          <div className="answer">
            {card.explanation && <Field label="Explanation" value={card.explanation} />}
            <Field label="Answer — say this" value={card.answer} />
            {card.remember && <Field label="Remember" value={card.remember} />}
            {card.redirect && <Field label="Redirect" value={card.redirect} />}
            {card.why && <Field label="Why" value={card.why} />}
            {progress && progress.reviews > 0 && (
              <p className="meta">
                Seen {progress.reviews}× · missed {progress.lapses}× · mastery{' '}
                {masteryScore(progress)}%
              </p>
            )}
            <div className="grades">
              {GRADES.map(({ grade, label, hint }) => (
                <button
                  key={grade}
                  type="button"
                  className={`grade ${grade}`}
                  title={hint}
                  onClick={() => handleGrade(grade)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      {value.split('\n\n').map((paragraph, index) => (
        <p key={index} className="field-value">
          {paragraph}
        </p>
      ))}
    </div>
  )
}
