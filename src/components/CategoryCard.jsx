import { Link } from "react-router-dom"

export default function CategoryCard({ title, image }) {
  return (
    <Link to={`/category/${title}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className="category-card">
        <img src={image} />
        <h3>{title}</h3>
      </div>
    </Link>
  )
}
