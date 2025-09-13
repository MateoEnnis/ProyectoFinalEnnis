import ItemListContainer from "../containers/ItemListContainer.jsx"

export default function Home(){
  return (
    <>
      <header className="hero">
        <h1>Woofly Pets 🐾</h1>
        <p>Todo para tu mejor amigo: collares, correas, arneses, juguetes y camas.</p>
      </header>
      <ItemListContainer />
    </>
  )
}
