import { NavLink, Link } from 'react-router-dom'
import CartWidget from './CartWidget.jsx'

export default function NavBar(){
  return (
    <nav className="nav">
      <div className="nav-inner container">
        <Link to="/" className="brand"><strong>Woofly Pets</strong></Link>
        <div className="menu">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/categoria/collares">Collares</NavLink>
          <NavLink to="/categoria/correas">Correas</NavLink>
          <NavLink to="/categoria/arneses">Arneses</NavLink>
          <NavLink to="/categoria/juguetes">Juguetes</NavLink>
          <NavLink to="/categoria/camas">Camas</NavLink>
          <NavLink to="/cart"><CartWidget /></NavLink>
        </div>
      </div>
    </nav>
  )
}
