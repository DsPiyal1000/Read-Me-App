import { useCallback, useEffect, useMemo, useState } from 'react'
import { getTrendingTopics } from '../services/neynar'

export function useTrendingTopics(initial = []) {
  const [topics, setTopics] = useState(initial)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchTopics = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const list = await getTrendingTopics()
      setTopics(list)
    } catch (e) {
      setError(e.message || 'Failed to load trending topics')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchTopics() }, [fetchTopics])

  const refresh = fetchTopics
  const onlyNames = useMemo(() => topics.map(t => t.topic ?? t.name ?? t), [topics])

  return { topics, onlyNames, loading, error, refresh }
}
