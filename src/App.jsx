Label chat
Today
import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'

function App() {
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [step, setStep] = useState('email') // email → verify → loggedIn
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // Check session on load
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser()
      if (data?.user) {
        setUser(data.user)
        setStep('loggedIn')
      }
    }
    checkUser()
  }, [])

  // SEND OTP
  const sendCode = async () => {
    if (!email) return alert('Enter email')

    setLoading(true)

    const { error } = await supabase.auth.signInWithOtp({
      email,
    })

    if (error) {
      alert(error.message)
    } else {
      alert('Verification code sent!')
      setStep('verify')
    }

    setLoading(false)
  }

  // VERIFY OTP
  const verifyCode = async () => {
    if (!code) return alert('Enter code')

    setLoading(true)

    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: 'email',
    })

    if (error) {
      alert(error.message)
    } else {
      setUser(data.user)
      setStep('loggedIn')
    }

    setLoading(false)
  }

  // LOGOUT
  const logout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    setEmail('')
    setCode('')
    setStep('email')
  }

  // ---------------- UI ----------------

  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
      <h1>🎂 Birthday Tribe</h1>

      {step === 'email' && (
        <>
          <h3>Enter your email</h3>

          <input
            type="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: 10, width: 250 }}
          />

          <br /><br />

          <button onClick={sendCode} disabled={loading}>
            {loading ? 'Sending...' : 'Send Code'}
          </button>
        </>
      )}

      {step === 'verify' && (
        <>
          <h3>Enter verification code</h3>

          <input
            type="text"
            placeholder="123456"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ padding: 10, width: 150 }}
          />

          <br /><br />

          <button onClick={verifyCode} disabled={loading}>
            {loading ? 'Verifying...' : 'Verify Code'}
          </button>
        </>
      )}

      {step === 'loggedIn' && (
        <>
          <h3>Welcome 🎉</h3>
          <p>{user?.email}</p>

          <button onClick={logout}>
            Logout
          </button>
        </>
      )}
    </div>
  )
}

export default Appimport { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'

function App() {
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [step, setStep] = useState('email') // email → verify → loggedIn
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // Check session on load
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser()
      if (data?.user) {
        setUser(data.user)
        setStep('loggedIn')
      }
    }
    checkUser()
  }, [])

  // SEND OTP
  const sendCode = async () => {
    if (!email) return alert('Enter email')

    setLoading(true)

    const { error } = await supabase.auth.signInWithOtp({
      email,
    })

    if (error) {
      alert(error.message)
    } else {
      alert('Verification code sent!')
      setStep('verify')
    }

    setLoading(false)
  }

  // VERIFY OTP
  const verifyCode = async () => {
    if (!code) return alert('Enter code')

    setLoading(true)

    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: 'email',
    })

    if (error) {
      alert(error.message)
    } else {
      setUser(data.user)
      setStep('loggedIn')
    }

    setLoading(false)
  }

  // LOGOUT
  const logout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    setEmail('')
    setCode('')
    setStep('email')
  }

  // ---------------- UI ----------------

  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif' }}>
      <h1>🎂 Birthday Tribe</h1>

      {step === 'email' && (
        <>
          <h3>Enter your email</h3>

          <input
            type="email"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: 10, width: 250 }}
          />

          <br /><br />

          <button onClick={sendCode} disabled={loading}>
            {loading ? 'Sending...' : 'Send Code'}
          </button>
        </>
      )}

      {step === 'verify' && (
        <>
          <h3>Enter verification code</h3>

          <input
            type="text"
            placeholder="123456"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ padding: 10, width: 150 }}
          />

          <br /><br />

          <button onClick={verifyCode} disabled={loading}>
            {loading ? 'Verifying...' : 'Verify Code'}
          </button>
        </>
      )}

      {step === 'loggedIn' && (
        <>
          <h3>Welcome 🎉</h3>
          <p>{user?.email}</p>

          <button onClick={logout}>
            Logout
          </button>
        </>
      )}
    </div>
  )
}

export default App
