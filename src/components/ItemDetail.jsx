import ItemCount from "./ItemCount";

function ItemDetail({ item }) {
  return (
    <div style={{ padding: 20 }}>
      <h2>{item.title}</h2>
      <p>Categoría: {item.category}</p>
      <p>Precio: ${item.price}</p>

      <ItemCount stock={10} initial={1} />
    </div>
  );
}

export default ItemDetail;
