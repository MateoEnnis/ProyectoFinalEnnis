import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext.jsx"
import CartItem from "../components/CartItem.jsx"

export default function Cart(){
  const { cart, clearCart, totalPrice } = useCart()

  if(!cart.length){
    return (
      <section className="empty">
        <p>Tu carrito está vacío.</p>
        <p><Link className="btn primary" to="/">Ver productos</Link></p>
      </section>
    )
  }

  return (
    <section className="card">
      <h2>Carrito</h2>
      <div className="hr" />
      <div style={{overflowX:"auto"}}>
        <table className="table">
          <thead>
            <tr>
              <th></th>
              <th>Producto</th>
              <th className="align-right">Precio</th>
              <th className="align-right">Cantidad</th>
              <th className="align-right">Subtotal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.map(it => <CartItem key={it.id} item={it} />)}
          </tbody>
        </table>
      </div>
      <div className="row" style={{justifyContent:"space-between", marginTop:"1rem"}}>
        <button className="btn danger" onClick={clearCart}>Vaciar carrito</button>
        <div className="row" style={{alignItems:"center", gap:"1rem"}}>
          <strong>Total: € {totalPrice.toFixed(2)}</strong>
          <Link className="btn primary" to="/checkout">Finalizar compra</Link>
        </div>
      </div>
    </section>
  )
}
