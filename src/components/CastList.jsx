import { truncate } from '../utils/format'

function CastItem({ cast }){
  const author = cast.author?.username || cast.author?.display_name || 'User'
  const text = cast.text || cast.body?.data?.text || ''
  const url = cast.url || (cast.hash ? `https://warpcast.com/~/compose?reply=${cast.hash}` : '#')
  return (
    <a href={url} target="_blank" rel="noreferrer" className="block border-2 rounded-bru p-4 bg-white shadow-bru" style={{borderColor:'var(--bru-border)'}}>
      <div className="text-sm text-slate-600 mb-1">@{author}</div>
      <div className="font-medium">{truncate(text, 200)}</div>
    </a>
  )
}

export default function CastList({ casts, loading, error, topic }){
  return (
    <section className="card p-5 md:p-6">
      <h3 className="font-semibold mb-3">#{topic}</h3>
      {loading && <p className="text-sm text-slate-500">Loading casts…</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {!loading && !error && (!casts || casts.length === 0) && (
        <p className="text-sm text-slate-600">No casts found for this topic.</p>
      )}
      <div className="grid grid-cols-1 gap-3">
        {casts?.map((c) => (
          <CastItem key={c.hash || c.id} cast={c} />
        ))}
      </div>
    </section>
  )
}
