import { hasApiKey } from '../services/neynar'

export default function ApiKeyWarning(){
  if (hasApiKey()) return null
  return (
    <div className="card p-4 mb-4 border-yellow-400" style={{borderColor:'#facc15'}}>
      <p className="text-sm"><strong>API key missing:</strong> Set <code>VITE_NEYNAR_API_KEY</code> in your <code>.env</code> file and restart the dev server.</p>
    </div>
  )
}
