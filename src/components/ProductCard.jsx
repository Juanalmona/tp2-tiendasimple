import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "15px",
        margin: "10px",
        width: "250px",
        textAlign: "center"
      }}
    >
    <img
  src={product.image}
  alt={product.name}
  style={{
    width: "200px",
    height: "200px",
    objectFit: "cover"
  }}
/>

      <h3>{product.name}</h3>

      <p>Precio: ${product.price}</p>

      <Link to={`/detalle/${product.id}`}>
        Ver detalle
      </Link>

    </div>
  );
}

export default ProductCard;