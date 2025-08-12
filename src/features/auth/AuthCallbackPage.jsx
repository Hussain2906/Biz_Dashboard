import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export default function AuthCallbackPage() {
  const navigate = useNavigate()
  const [error, setError] = useState(null)

  useEffect(() => {
    async function finish() {
      try {
        // This will parse the hash if present and set the session automatically
        const { data, error } = await supabase.auth.getSession()
        if (error) {
          setError(error.message)
          return
        }

        // If no session found, try to recover from hash fragment
        if (!data?.session) {
          const { data: sessionData, error: hashError } = await supabase.auth.setSessionFromUrl({ storeSession: true })
          if (hashError) {
            setError(hashError.message)
            return
          }
          if (!sessionData?.session) {
            setError('No session found. Try logging in again.')
            return
          }
        }

        navigate('/dashboard', { replace: true })
      } catch (e) {
        setError(e.message || 'Unexpected error')
      }
    }

    finish()
  }, [navigate])

  if (error) {
    return (
      <div className="p-6 max-w-md">
        <h2 className="text-xl font-semibold mb-2">Sign-in error</h2>
        <p className="text-red-600 text-sm">{error}</p>
        <button onClick={() => navigate('/login')} className="mt-4 px-3 py-2 rounded-md border">
          Back to login
        </button>
      </div>
    )
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-2">Signing you in…</h2>
      <p>Please wait.</p>
    </div>
  )
}
