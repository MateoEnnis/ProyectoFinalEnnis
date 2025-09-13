import { useState } from "react"
import ItemCount from "./ItemCount.jsx"
import { useCart } from "../context/CartContext.jsx"
import { Link } from "react-router-dom"

export default function ItemDetail({ product }){
  const { addItem } = useCart()
  const [addedQty, setAddedQty] = useState(0)

  const handleAdd = (qty) => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      stock: product.stock
    }, qty)
    setAddedQty(qty)
  }

  return (
    <article className="card detail">
      <img src={product.image} alt={product.title} />
      <div>
        <h2>{product.title}</h2>
        <p className="muted">{product.description}</p>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <span className="price">€ {product.price}</span>
          <span className="badge">Stock: {product.stock}</span>
        </div>
        <div className="hr" />
        {addedQty > 0 ? (
          <div className="row">
            <Link className="btn primary" to="/cart">Ir al carrito</Link>
            <Link className="btn" to="/">Seguir comprando</Link>
          </div>
        ) : (
          <ItemCount stock={product.stock} initial={1} onAdd={handleAdd} />
        )}
      </div>
    </article>
  )
}
