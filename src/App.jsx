import { useState } from 'react'
import { supabase } from './lib/supabase'

function App() {
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [step, setStep] = useState('email') // email → verify
  const [loading, setLoading] = useState(false)

  // STEP 1: Send OTP
  const sendCode = async () => {
    if (!email) return alert('Enter email')

    setLoading(true)

    const { error } = await supabase.auth.signInWithOtp({
      email,
    })

    if (error) {
      alert(error.message)
    } else {
      alert('Code sent to your email')
      setStep('verify')
    }

    setLoading(false)
  }

  // STEP 2: Verify OTP
  const verifyCode = async () => {
    if (!code) return alert('Enter code')

    setLoading(true)

    const { error } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: 'email',
    })

    if (error) {
      alert(error.message)
    } else {
      alert('Login successful 🎉')
    }

    setLoading(false)
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>🎂 Birthday Tribe</h1>

      {step === 'email' && (
        <>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <br /><br />

          <button onClick={sendCode} disabled={loading}>
            {loading ? 'Sending...' : 'Send Code'}
          </button>
        </>
      )}

      {step === 'verify' && (
        <>
          <input
            type="text"
            placeholder="Enter verification code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />

          <br /><br />

          <button onClick={verifyCode} disabled={loading}>
            {loading ? 'Verifying...' : 'Verify Code'}
          </button>
        </>
      )}
    </div>
  )
}

export default App
