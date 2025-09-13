import { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../services/firebase.js'
import { useCart } from '../context/CartContext.jsx'
import { Link, useNavigate } from 'react-router-dom'

export default function Checkout(){
  const { cart, totalPrice, clearCart } = useCart()
  const [form, setForm] = useState({ name:'', email:'', phone:'', address:'' })
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')
  const navigate = useNavigate()

  // ✅ Validaciones sencillas
  const isEmail = (v) => /\S+@\S+\.\S+/.test(v)
  const canSubmit =
    form.name.trim().length >= 3 &&
    isEmail(form.email) &&
    form.phone.trim().length >= 6 &&
    form.address.trim().length >= 5 &&
    cart.length > 0

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const createOrder = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    if(!canSubmit) return

    try{
      setLoading(true)
      // Estructura de orden que exige la consigna
      const order = {
        buyer: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
        },
        items: cart.map(i => ({
          id: i.id,
          title: i.title,
          price: Number(i.price),
          qty: i.qty
        })),
        total: Number(totalPrice.toFixed(2)),
        createdAt: serverTimestamp(),
      }

      const ref = await addDoc(collection(db, 'orders'), order)
      setOrderId(ref.id)
      clearCart() // Limpia carrito tras compra exitosa
    }catch(err){
      console.error(err)
      setErrorMsg('Ocurrió un error al generar la orden. Intenta nuevamente.')
    }finally{
      setLoading(false)
    }
  }

  // ✅ Si no hay productos, no hay checkout
  if(!cart.length && !orderId){
    return (
      <section className="empty">
        <p>No tienes productos en el carrito.</p>
        <p><Link className="btn primary" to="/">Explorar productos</Link></p>
      </section>
    )
  }

  // ✅ Pantalla de gracias con ID de la orden
  if(orderId){
    return (
      <section className="card">
        <h2>¡Gracias por tu compra! 🎉</h2>
        <p className="muted">Este es el ID de tu orden:</p>
        <p><strong>{orderId}</strong></p>
        <div className="row" style={{gap:'.5rem'}}>
          <Link className="btn primary" to="/">Volver al inicio</Link>
          <button className="btn" onClick={() => navigate('/cart')}>Ver carrito</button>
        </div>
      </section>
    )
  }

  // ✅ Formulario de compra
  return (
    <section className="card">
      <h2>Checkout</h2>
      <div className="hr" />
      <form className="grid" onSubmit={createOrder} noValidate>
        <input
          className="input"
          name="name"
          placeholder="Nombre y Apellido"
          value={form.name}
          onChange={handleChange}
          autoComplete="name"
          required
        />
        <input
          className="input"
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />
        <input
          className="input"
          name="phone"
          placeholder="Teléfono"
          value={form.phone}
          onChange={handleChange}
          autoComplete="tel"
          required
        />
        <input
          className="input"
          name="address"
          placeholder="Dirección de entrega"
          value={form.address}
          onChange={handleChange}
          autoComplete="address-line1"
          required
        />

        <div className="row" style={{justifyContent:'space-between', alignItems:'center', gap:'.5rem'}}>
          <span className="muted">Total a pagar: <strong>€ {totalPrice.toFixed(2)}</strong></span>
          <button className="btn primary" type="submit" disabled={!canSubmit || loading}>
            {loading ? 'Generando orden…' : 'Confirmar compra'}
          </button>
        </div>

        {errorMsg ? <p className="muted" style={{color:'#fca5a5'}}>{errorMsg}</p> : null}
      </form>
    </section>
  )
}
