import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import api from "../api/api"
import ProductCard from "../components/ProductCard"
import Loader from "../components/Loader"

import laptop1 from "../assets/products/laptops/laptop1.jpg"
import laptop2 from "../assets/products/laptops/laptop2.jpg"

import mobile1 from "../assets/products/mobiles/mobile1.jpg"
import mobile2 from "../assets/products/mobiles/mobile2.jpg"

import acc1 from "../assets/products/accessories/accessory1.jpg"
import acc2 from "../assets/products/accessories/accessory2.jpg"
import acc3 from "../assets/products/accessories/accessory3.jpg"

const categoryMap = {
  laptops: "laptop",
  mobiles: "mobile",
  accessories: "accessory"
}

const imageMap = {
  laptop: [laptop1, laptop2],
  mobile: [mobile1, mobile2],
  accessory: [acc1, acc2, acc3]
}

export default function CategoryPage() {
  const { name } = useParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const key = name.toLowerCase()
    const normalizedCategory = categoryMap[key] || key

    api
      .get("/products")
      .then(res => {
        const filtered = res.data
          .filter(
            p => p.category.toLowerCase() === normalizedCategory
          )
          .map((p, index) => {
            const images = imageMap[normalizedCategory] || []
            return {
              ...p,
              _uiImage: images[index % images.length]
            }
          })

        setProducts(filtered)
      })
      .finally(() => setLoading(false))
  }, [name])

  if (loading) return <Loader />

  return (
    <div style={{ padding: "40px" }}>
      <h2 style={{ marginBottom: "30px" }}>{name}</h2>

      <div className="products-page">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {products.length === 0 && (
        <p>No products found for this category.</p>
      )}
    </div>
  )
}
