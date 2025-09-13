import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../services/firebase.js'
import ItemDetail from '../components/ItemDetail.jsx'

export default function ItemDetailContainer(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      setLoading(true)
      try{
        const ref = doc(db, 'products', id)
        const snap = await getDoc(ref)
        setProduct(snap.exists() ? ({ id: snap.id, ...snap.data() }) : null)
      } finally{
        setLoading(false)
      }
    })()
  }, [id])

  if(loading) return <p className="loading">Cargando detalle…</p>
  if(!product) return <p className="empty">Producto no encontrado.</p>
  return <ItemDetail product={product} />
}
