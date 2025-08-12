import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(null)
  const [sending, setSending] = useState(false)   // ← NEW

  async function handleSend(e) {
    e.preventDefault()
    setError(null)
    setSending(true)                              // ← NEW
    const redirectTo = `${window.location.origin}/auth/callback`
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: redirectTo }
    })
    setSending(false)                             // ← NEW
    if (error) setError(error.message)
    else setSent(true)
  }

  if (sent) {
    return (
      <div className="p-6 max-w-md">
        <h2 className="text-xl font-semibold mb-2">Check your email</h2>
        <p>We sent a magic link to <b>{email}</b>. Open it on this device.</p>
      </div>
    )
  }

  return (
    <div>
      <form onSubmit={handleSend} className="p-6 max-w-md space-y-4">
        <h2 className="text-xl font-semibold">Login</h2>
        <input
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full border rounded-md px-3 py-2"
        />
        <button
          disabled={sending || !email}
          className={`px-4 py-2 rounded-md text-white ${sending ? 'bg-gray-500' : 'bg-black'}`}
        >
          {sending ? 'Sending…' : 'Send magic link'}
        </button>
        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>
    </div>
  )
}
