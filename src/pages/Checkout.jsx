import useCart from "../hooks/useCart"

export default function Checkout() {
  const { cart, clearCart } = useCart()

  const placeOrder = () => {
    clearCart()
    alert("Order placed successfully")
  }

  return (
    <div className="checkout">
      <h2>Checkout</h2>
      <p>Total items: {cart.length}</p>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  )
}
