import { useCart } from "../context/CartContext.jsx"

export default function CartItem({ item }){
  const { removeItem } = useCart()
  return (
    <tr>
      <td><img src={item.image} alt={item.title} style={{width:56, height:56, objectFit:"cover", borderRadius:8}}/></td>
      <td>{item.title}</td>
      <td className="align-right">€ {item.price}</td>
      <td className="align-right">{item.qty}</td>
      <td className="align-right">€ {(item.qty * Number(item.price)).toFixed(2)}</td>
      <td className="align-right">
        <button className="btn danger" onClick={() => removeItem(item.id)}>Quitar</button>
      </td>
    </tr>
  )
}
