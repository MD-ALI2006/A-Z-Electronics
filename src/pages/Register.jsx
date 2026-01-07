import { useState } from "react"
import "../styles/auth.css"

export default function Register() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <form className="auth-form">
      <h2>Create Account</h2>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
      <button>Register</button>
    </form>
  )
}
