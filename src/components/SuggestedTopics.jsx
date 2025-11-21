import { useApp } from '../contexts/AppContext'
import { useTrendingTopics } from '../hooks/useTrendingTopics'

export default function SuggestedTopics(){
  const { setSelectedTopic } = useApp()
  const { onlyNames, loading, error, refresh } = useTrendingTopics()

  return (
    <section className="card p-5 md:p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">Suggested Topics</h3>
        <button className="btn text-sm" onClick={refresh}>Refresh</button>
      </div>
      {loading && <p className="text-sm text-slate-500">Loading trending topics…</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      <p className="text-xs text-slate-500 mb-2">Click on any topic to see related conversations</p>
      <div className="flex flex-wrap gap-2">
        {onlyNames.slice(0, 20).map(t => (
          <button key={t} className="tag" onClick={()=>setSelectedTopic(t)}>#{t}</button>
        ))}
      </div>
    </section>
  )
}
