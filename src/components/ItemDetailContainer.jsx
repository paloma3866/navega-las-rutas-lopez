import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../data";
import ItemDetail from "./ItemDetail";

function ItemDetailContainer() {
  const { itemId } = useParams();
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    getProductById(itemId).then(setProducto);
  }, [itemId]);

  if (!producto) return <h2>Cargando...</h2>;

  return <ItemDetail item={producto} />;
}

export default ItemDetailContainer;
