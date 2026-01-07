import { db } from "../db.js"

export const login = (req, res) => {
  const { email, password } = req.body
  db.query(
    "SELECT * FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, data) => {
      if (err) return res.status(500).json(err)
      if (data.length === 0) return res.status(401).json("Invalid credentials")
      res.json(data[0])
    }
  )
}

export const register = (req, res) => {
  const { email, password } = req.body
  db.query(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, password],
    err => {
      if (err) return res.status(500).json(err)
      res.json("User created")
    }
  )
}
