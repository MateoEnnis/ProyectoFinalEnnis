import Item from "./Item.jsx"

export default function ItemList({ products = [] }){
  const safe = (products || []).filter(Boolean)
  // Debug rápido en consola para ver si llega algo raro:
  // console.log("ItemList products:", products)

  return (
    <div className="grid">
      {safe.map((p, i) => (
        <Item key={p?.id ?? i} product={p} />
      ))}
    </div>
  )
}
