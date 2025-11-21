import { useCallback, useEffect, useState } from 'react'
import { searchCasts } from '../services/neynar'

export function useTopicCasts(topic) {
  const [casts, setCasts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const run = useCallback(async () => {
    if (!topic) return
    setLoading(true)
    setError('')
    try {
      const res = await searchCasts(topic)
      setCasts(res)
    } catch (e) {
      setError(e.message || 'Failed to search casts')
    } finally {
      setLoading(false)
    }
  }, [topic])

  useEffect(() => { run() }, [run])

  return { casts, loading, error, refetch: run }
}
