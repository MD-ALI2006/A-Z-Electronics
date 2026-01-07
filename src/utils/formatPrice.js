export default function formatPrice(value) {
  return "₹" + value.toLocaleString("en-IN")
}
