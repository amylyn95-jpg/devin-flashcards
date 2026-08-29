import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'
import deckData from './data/deck.json'
import { StudyView } from './components/StudyView'
import { ProgressView } from './components/ProgressView'
import { HomeView } from './components/HomeView'
import { emptyState, loadState, recordStudyDay, saveState } from './storage'
import { dueCards, newProgress, review, weakestCards } from './srs'
import type { Card, Deck, Grade, ProgressState } from './types'

const deck = deckData as Deck

export type Session = {
  label: string
  cards: Card[]
}

type Screen =
  | { name: 'home' }
  | { name: 'study'; session: Session; startedAt: number }
  | { name: 'progress' }

export default function App() {
  const [state, setState] = useState<ProgressState>(() => loadState())
  const [screen, setScreen] = useState<Screen>({ name: 'home' })

  useEffect(() => {
    saveState(state)
  }, [state])

  const grade = useCallback((card: Card, grade: Grade) => {
    setState((previous) => {
      const current = previous.cards[card.id] ?? newProgress()
      return {
        ...previous,
        cards: { ...previous.cards, [card.id]: review(current, grade) },
        history: recordStudyDay(previous.history),
      }
    })
  }, [])

  const startSession = useCallback((session: Session) => {
    if (session.cards.length === 0) return
    setScreen({ name: 'study', session, startedAt: Date.now() })
  }, [])

  const sessions = useMemo(() => {
    const due = dueCards(deck.cards, state)
    const weak = weakestCards(deck.cards, state, 15)
    return { due, weak }
  }, [state])

  const resetProgress = useCallback(() => {
    setState(emptyState())
  }, [])

  const importProgress = useCallback((imported: ProgressState) => {
    setState(imported)
  }, [])

  return (
    <div className="app">
      <header className="topbar">
        <button
          type="button"
          className="brand"
          onClick={() => setScreen({ name: 'home' })}
          aria-label="Go to home"
        >
          Devin Flashcards
        </button>
        <nav>
          <button
            type="button"
            className={screen.name === 'home' ? 'nav active' : 'nav'}
            onClick={() => setScreen({ name: 'home' })}
          >
            Study
          </button>
          <button
            type="button"
            className={screen.name === 'progress' ? 'nav active' : 'nav'}
            onClick={() => setScreen({ name: 'progress' })}
          >
            Progress
          </button>
        </nav>
      </header>

      <main>
        {screen.name === 'home' && (
          <HomeView
            deck={deck}
            state={state}
            dueCount={sessions.due.length}
            weakCount={sessions.weak.length}
            onStart={startSession}
          />
        )}
        {screen.name === 'study' && (
          <StudyView
            key={screen.startedAt}
            session={screen.session}
            state={state}
            onGrade={grade}
            onDone={() => setScreen({ name: 'home' })}
          />
        )}
        {screen.name === 'progress' && (
          <ProgressView
            deck={deck}
            state={state}
            onStart={startSession}
            onReset={resetProgress}
            onImport={importProgress}
          />
        )}
      </main>
    </div>
  )
}
