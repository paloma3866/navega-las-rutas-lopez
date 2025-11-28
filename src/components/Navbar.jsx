import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: 20, padding: 20, background: "#eee" }}>
      <Link to="/">Inicio</Link>
      <Link to="/category/remeras">Remeras</Link>
      <Link to="/category/pantalones">Pantalones</Link>
      <Link to="/category/buzos">Buzos</Link>
    </nav>
  );
}

export default Navbar;
