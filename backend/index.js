const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const products = [
  {
    id: 1,
    name: "Remera Azul",
    price: 2500,
    description: "Remera de algodon color azul.",
    image: "/images/remera-azul.png"
  },
  {
    id: 2,
    name: "Pantalón Jeans",
    price: 7500,
    description: "Jeans clasicos corte recto.",
    image: "/images/jeans.png"
  },
  {
    id: 3,
    name: "Zapatillas Running",
    price: 15000,
    description: "Zapatillas deportivas para correr.",
    image: "/images/zapatillas.png"
  },
  {
    id: 4,
    name: "Campera Negra",
    price: 12000,
    description: "Campera abrigada color negro."
,
    image: "/images/campera.png"
  },
  {
    id: 5,
    name: "Gorra Roja",
    price: 2000,
    description: "Gorra ajustable color rojo.",
    image: "/images/gorra.png"
  }
];


// Lista completa
app.get("/api/productos", (req, res) => {
  res.json(products);
});

// Un producto
app.get("/api/productos/:id", (req, res) => {
  const producto = products.find(
    (p) => p.id === parseInt(req.params.id)
  );

  if (!producto) {
    return res.status(404).json({
      mensaje: "Producto no encontrado"
    });
  }

  res.json(producto);
});

// AL FINAL

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});