import formatPrice from "../utils/formatPrice"
import useCart from "../hooks/useCart"

export default function CartItem({ item }) {
  const { removeFromCart } = useCart()

  return (
    <div className="cart-item">
      <div
        className="cart-item-image"
        style={{ backgroundImage: `url(${item.image})` }}
      />

      <div className="cart-item-info">
        <h4>{item.name}</h4>
        <p>{formatPrice(item.price)} × {item.qty}</p>
        <button onClick={() => removeFromCart(item.id)}>Remove</button>
      </div>
    </div>
  )
}
