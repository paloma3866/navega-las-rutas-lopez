import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts, getProductsByCategory } from "../data";
import ItemList from "./ItemList";

function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (categoryId) {
      getProductsByCategory(categoryId).then(setItems);
    } else {
      getProducts().then(setItems);
    }
  }, [categoryId]);

  if (items.length === 0) return <h2 style={{ textAlign: "center" }}>Cargando...</h2>;

  return <ItemList items={items} />;
}

export default ItemListContainer;
