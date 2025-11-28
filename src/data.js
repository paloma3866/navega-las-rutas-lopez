const productos = [
  { id: "1", title: "Remera Oversize", category: "remeras", price: 8000 },
  { id: "2", title: "Jean Mom", category: "pantalones", price: 15000 },
  { id: "3", title: "Buzo Hoodie", category: "buzos", price: 20000 },
  { id: "4", title: "Remera Básica", category: "remeras", price: 6000 },
];

export function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(productos), 800);
  });
}

export function getProductsByCategory(categoryId) {
  return new Promise((resolve) => {
    setTimeout(
      () => resolve(productos.filter((p) => p.category === categoryId)),
      800
    );
  });
}

export function getProductById(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(productos.find((p) => p.id === id)), 800);
  });
}
