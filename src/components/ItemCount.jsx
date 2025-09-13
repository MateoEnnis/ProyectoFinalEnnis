import { useState } from "react"

export default function ItemCount({ stock = 0, initial = 1, onAdd }){
  const [count, setCount] = useState(initial)
  const inc = () => setCount(c => Math.min(c + 1, stock))
  const dec = () => setCount(c => Math.max(c - 1, 1))

  return (
    <div className="row">
      <div className="qtyBox">
        <button className="qtyBtn" onClick={dec} disabled={count <= 1}>−</button>
        <span className="badge">{count}</span>
        <button className="qtyBtn" onClick={inc} disabled={count >= stock}>+</button>
      </div>
      <button className="btn primary" disabled={stock <= 0} onClick={() => onAdd(count)}>
        {stock > 0 ? "Agregar al carrito" : "Sin stock"}
      </button>
    </div>
  )
}
