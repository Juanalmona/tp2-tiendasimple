// import { useParams, Link } from "react-router-dom";
// import products from "../data/products";

// function Detalle() {
//   const { id } = useParams();
//   const product = products.find((p) => p.id === parseInt(id));

//   if (!product) return <p>Producto no encontrado</p>;

//   return (
//     <div>
//       <img 
//         src={product.image} 
//         alt={product.name} 
//         style={{ width: "250px", height: "250px", objectFit: "cover" }} 
//       />
//       <h2>{product.name}</h2>
//       <p>Precio: ${product.price}</p>
//       <p>{product.description}</p>
//       <Link to="/">Volver al catalogo</Link>
//     </div>
//   );
// }

// export default Detalle;


import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Detalle() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://tp2-tiendasimple-1.onrender.com/api/productos/${id}`)    
      .then((response) => response.json())
      .then((data) => setProduct(data))
      .catch((error) => console.error(error));
  }, [id]);

  if (!product) {
    return <p>Cargando...</p>;
  }

  return (
    <div>
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "250px",
          height: "250px",
          objectFit: "cover"
        }}
      />

      <h2>{product.name}</h2>

      <p>Precio: ${product.price}</p>

      <p>{product.description}</p>

      <Link to="/">Volver al catálogo</Link>
    </div>
  );
}

export default Detalle;