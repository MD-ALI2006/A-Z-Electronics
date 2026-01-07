import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import api from "../api/api"
import useCart from "../hooks/useCart"
import formatPrice from "../utils/formatPrice"

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const { addToCart } = useCart()

  useEffect(() => {
    api.get(`/products/${id}`).then(res => setProduct(res.data))
  }, [id])

  if (!product) return null

  return (
    <div className="product-details">
      <img src={product.image} />
      <div>
        <h2>{product.name}</h2>
        <p>{formatPrice(product.price)}</p>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  )
}
