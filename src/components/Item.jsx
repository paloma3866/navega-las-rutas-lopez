import { Link } from "react-router-dom";

function Item({ item }) {
  return (
    <div style={{ border: "1px solid #aaa", padding: 20, borderRadius: 8, width: 200 }}>
      <h3>{item.title}</h3>
      <p>Precio: ${item.price}</p>
      <Link to={`/item/${item.id}`}>Ver detalle</Link>
    </div>
  );
}

export default Item;
