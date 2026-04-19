import { useState, useCallback, useEffect } from 'react'

const WORD_COUNT = 3
const LS_KEY = 'tw_guard'

function loadSaved() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function useAttemptGuard() {
  const empty = Array(WORD_COUNT).fill('')
  const saved = loadSaved()

  const [words, setWords] = useState(saved?.words ?? empty)
  const [prevWords, setPrevWords] = useState(saved?.prevWords ?? null)
  const [attempt, setAttempt] = useState(saved?.attempt ?? 1)
  const [warningVisible, setWarning] = useState(false)

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify({ words, prevWords, attempt }))
  }, [words, prevWords, attempt])

  const getLockedIndices = useCallback(
    (currentWords) => {
      if (!prevWords) return new Set()

      const changedIndices = currentWords.reduce((acc, w, i) => {
        if (w !== prevWords[i]) acc.add(i)
        return acc
      }, new Set())

      if (changedIndices.size === 0) return new Set()

      return new Set([...Array(WORD_COUNT).keys()].filter((i) => !changedIndices.has(i)))
    },
    [prevWords],
  )

  const handleWordChange = useCallback(
    (index, value) => {
      if (!prevWords) {
        setWords((prev) => {
          const next = [...prev]
          next[index] = value
          return next
        })
        return
      }

      setWords((prev) => {
        const next = [...prev]
        next[index] = value

        const diffCount = next.filter((w, i) => w !== prevWords[i]).length

        if (diffCount > 1) {
          next[index] = prev[index]
          setWarning(true)
          setTimeout(() => setWarning(false), 2800)
          return next
        }

        setWarning(false)
        return next
      })
    },
    [prevWords],
  )

  const undoChange = useCallback(() => {
    if (!prevWords) return
    setWords([...prevWords])
    setWarning(false)
  }, [prevWords])

  const commitWords = useCallback(() => {
    setPrevWords([...words])
    setAttempt((a) => Math.min(a + 1, 3))
  }, [words])

  const resetAll = useCallback(() => {
    setWords(empty)
    setPrevWords(null)
    setAttempt(1)
    setWarning(false)
    localStorage.removeItem(LS_KEY)
  }, [])

  return {
    words,
    lockedIndices: getLockedIndices(words),
    warningVisible,
    handleWordChange,
    undoChange,
    commitWords,
    resetAll,
    attempt,
  }
}
