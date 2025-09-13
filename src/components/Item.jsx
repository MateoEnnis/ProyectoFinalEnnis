import { Link } from "react-router-dom"

const FALLBACK_IMG = "https://via.placeholder.com/600x400?text=Woofly+Pets"

export default function Item({ product }){
  if (!product) return null; // evita crashear si llega algo falsy

  const {
    id,
    image = FALLBACK_IMG,
    title = "Producto",
    description = "",
    price = 0
  } = product

  return (
    <article className="card">
      <img src={image} alt={title} loading="lazy" />
      <h3>{title}</h3>
      <p className="muted">
        {description.slice(0, 90)}
        {description.length > 90 ? "…" : ""}
      </p>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <span className="price">€ {price}</span>
        <Link to={`/item/${id}`} className="btn primary">Ver detalle</Link>
      </div>
    </article>
  )
}
