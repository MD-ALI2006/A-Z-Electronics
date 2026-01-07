import { Link } from "react-router-dom"
import useCart from "../hooks/useCart"
import formatPrice from "../utils/formatPrice"
import "../styles/card.css"

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div
      className="product-card"
      style={{ backgroundImage: `url(${product._uiImage})` }}
    >
      <div className="product-content">
        <h3>{product.name}</h3>
        <p>{formatPrice(product.price)}</p>

        <div className="card-actions">
          <button onClick={() => addToCart(product)}>Add to Cart</button>
          <Link to={`/products/${product.id}`}>View</Link>
        </div>
      </div>
    </div>
  )
}
