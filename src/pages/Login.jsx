import { useState } from "react"
import useAuth from "../hooks/useAuth"
import "../styles/auth.css"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { login } = useAuth()

  const submit = e => {
    e.preventDefault()
    login({ email })
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <h2>Login</h2>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
      <button>Login</button>
    </form>
  )
}
