import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Catalogo from "./views/Catalogo";
import Detalle from "./views/Detalle";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Catalogo />} />
        <Route path="/detalle/:id" element={<Detalle />} />
      </Routes>
    </Router>
  );
}

export default App;