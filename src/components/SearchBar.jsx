import { useState } from 'react'
import { useApp } from '../contexts/AppContext'

export default function SearchBar() {
  const { setSelectedTopic } = useApp()
  const [text, setText] = useState('')

  function onSubmit(e){
    e.preventDefault()
    if (!text.trim()) return
    setSelectedTopic(text.trim())
    setText('')
  }

  return (
    <section className="card p-5 md:p-6 mb-6">
      <h2 className="font-semibold mb-3">Search Crypto Topics</h2>
      <form onSubmit={onSubmit} className="flex gap-2">
        <div className="flex-1 flex items-center border-2 rounded-bru shadow-bru bg-white" style={{borderColor:'var(--bru-border)'}}>
          <span className="px-3 text-slate-500">#</span>
          <input className="w-full p-3 outline-none" placeholder="Search crypto topics..." value={text} onChange={e=>setText(e.target.value)} />
        </div>
        <button className="btn">Search</button>
      </form>
      <p className="text-xs text-slate-500 mt-2">Try: #bitcoin, #defi, #nft, #web3</p>
    </section>
  )
}
