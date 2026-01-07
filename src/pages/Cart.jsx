// src/pages/Cart.jsx

import useCart from "../hooks/useCart"
import CartItem from "../components/CartItem"
import { Link } from "react-router-dom"
import "../styles/cart.css"

export default function Cart() {
  const { cart } = useCart()

  if (cart.length === 0) {
    return <p style={{ padding: "40px" }}>Your cart is empty</p>
  }

  return (
    <div className="cart-page">
      {cart.map(item => (
        <CartItem key={item.id} item={item} />
      ))}
      <Link to="/checkout" className="checkout-btn">Proceed to Checkout</Link>
    </div>
  )
}
