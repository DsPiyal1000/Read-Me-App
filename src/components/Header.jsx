export default function Header() {
  return (
    <header className="card p-6 md:p-8 mb-6 flex items-start justify-between">
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          <span className="text-ink">Read</span>
          <span className="bg-gradient-to-r from-bru-blue to-bru-purple bg-clip-text text-transparent">Me</span>
        </h1>
        <p className="text-sm md:text-base text-slate-600 mt-1">Search and discover crypto conversations from Farcaster</p>
      </div>
      <a className="btn text-sm" href="https://neynar.com" target="_blank" rel="noreferrer">Powered by Neynar</a>
    </header>
  )
}
