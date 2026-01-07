import CategoryCard from "../components/CategoryCard"
import laptop from "../assets/laptop.jpg"
import mobile from "../assets/mobile.jpg"
import accessories from "../assets/accessories.jpg"
import "../styles/home.css"

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>A-Z ELECTRONICS</h1>
        <p>Your one-stop destination for quality electronics</p>
      </section>

      <section className="categories">
        <CategoryCard title="Laptops" image={laptop} />
        <CategoryCard title="Mobiles" image={mobile} />
        <CategoryCard title="Accessories" image={accessories} />
      </section>
    </div>
  )
}
