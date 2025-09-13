import { useCart } from '../context/CartContext.jsx'

export default function CartWidget(){
  const { totalQuantity } = useCart()
  return (
    <span aria-label="Carrito">
      🛒 <span className="badge">{totalQuantity}</span>
    </span>
  )
}
