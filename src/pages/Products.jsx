import { useEffect, useState } from "react"
import api from "../api/api"
import ProductCard from "../components/ProductCard"
import Loader from "../components/Loader"
import "../styles/products.css"

import laptop1 from "../assets/products/laptops/laptop1.jpg"
import laptop2 from "../assets/products/laptops/laptop2.jpg"

import mobile1 from "../assets/products/mobiles/mobile1.jpg"
import mobile2 from "../assets/products/mobiles/mobile2.jpg"

import acc1 from "../assets/products/accessories/accessory1.jpg"
import acc2 from "../assets/products/accessories/accessory2.jpg"
import acc3 from "../assets/products/accessories/accessory3.jpg"

const imageMap = {
  laptop: [laptop1, laptop2],
  mobile: [mobile1, mobile2],
  accessory: [acc1, acc2, acc3]
}

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get("/products").then(res => {
      const mapped = res.data.map((p, index) => {
        const key = p.category.toLowerCase()
        const images = imageMap[key] || []
        return {
          ...p,
          _uiImage: images[index % images.length]
        }
      })

      setProducts(mapped)
      setLoading(false)
    })
  }, [])

  if (loading) return <Loader />

  return (
    <div className="products-page">
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
