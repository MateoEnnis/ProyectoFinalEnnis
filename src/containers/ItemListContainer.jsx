import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../services/firebase.js'
import ItemList from '../components/ItemList.jsx'

export default function ItemListContainer(){
  const { categoryId } = useParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      setLoading(true)
      try{
        const ref = collection(db, 'products')
        const q = categoryId ? query(ref, where('category','==',categoryId)) : ref
        const snap = await getDocs(q)
        setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() })))
      } finally{
        setLoading(false)
      }
    })()
  }, [categoryId])

  return (
    <section>
      {categoryId ? <h2>Categoría: <span className="badge">{categoryId}</span></h2> : null}
      {loading ? <p className="loading">Cargando productos…</p>
        : products.length ? <ItemList products={products}/>
        : <p className="empty">No hay productos disponibles.</p>}
    </section>
  )
}
