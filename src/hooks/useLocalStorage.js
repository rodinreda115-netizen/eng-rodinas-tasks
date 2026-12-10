import { useEffect, useState } from 'react'

// useState that reads its first value from localStorage and writes back
// on every change, so the task list survives a refresh.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key)
      return saved === null ? initialValue : JSON.parse(saved)
    } catch {
      // Storage blocked or the saved JSON is broken: start clean.
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full or blocked: the app keeps working for this session.
    }
  }, [key, value])

  return [value, setValue]
}
