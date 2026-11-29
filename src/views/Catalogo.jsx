import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function Catalogo() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
      fetch("https://tp2-tiendasimple-1.onrender.com/api/productos")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div>
      <h2>Catálogo de Productos</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center"
        }}
      >
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Catalogo;