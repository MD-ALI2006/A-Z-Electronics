import { Link } from "react-router-dom"
import useAuth from "../hooks/useAuth"
import "../styles/navbar.css"

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="navbar">
      <h2 className="logo">A-Z ELECTRONICS</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        {user ? (
          <>
            <Link to="/orders">Orders</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  )
}
