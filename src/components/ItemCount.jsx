import { useState } from "react";

function ItemCount({ stock, initial }) {
  const [count, setCount] = useState(initial);

  function add() {
    if (count < stock) setCount(count + 1);
  }

  function subtract() {
    if (count > 1) setCount(count - 1);
  }

  return (
    <div style={{ marginTop: 20 }}>
      <button onClick={subtract}>-</button>
      <span style={{ margin: "0 10px" }}>{count}</span>
      <button onClick={add}>+</button>
    </div>
  );
}

export default ItemCount;
