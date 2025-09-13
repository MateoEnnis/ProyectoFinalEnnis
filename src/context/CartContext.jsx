import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }){
  const [cart, setCart] = useState([]) // [{id, title, price, qty, image, stock}]

  const addItem = (product, qty) => {
    setCart(prev => {
      const found = prev.find(p => p.id === product.id)
      if(found){
        const stock = product.stock ?? found.stock ?? 99
        const newQty = Math.min(found.qty + qty, stock)
        return prev.map(p => p.id === product.id ? { ...p, qty: newQty } : p)
      }
      return [...prev, { ...product, qty }]
    })
  }

  const removeItem = (id) => setCart(prev => prev.filter(p => p.id !== id))
  const clearCart = () => setCart([])

  const totals = useMemo(() => {
    const totalQuantity = cart.reduce((acc, p) => acc + p.qty, 0)
    const totalPrice = cart.reduce((acc, p) => acc + p.qty * Number(p.price || 0), 0)
    return { totalQuantity, totalPrice }
  }, [cart])

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clearCart, ...totals }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
