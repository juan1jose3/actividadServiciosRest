
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import ClientesList from "./pages/clientes/ClientsList";
import ClienteForm from "./pages/clientes/ClienteForm";
import EditarCliente from "./pages/clientes/EditarCliente";

import ProductosList from "./pages/productos/ProductosList";
import ProductoForm from "./pages/productos/ProductoForm";
import EditarProducto from "./pages/productos/EditarProducto";

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          
          <Route path="/" element={<Navigate to="/clientes" />} />

          {/* CRUD Clientes */}
          <Route path="/clientes" element={<ClientesList />} />
          <Route path="/clientes/nuevo" element={<ClienteForm />} />
          <Route path="/clientes/editar/:codigo" element={<EditarCliente />} />

          {/* CRUD Productos */}
          <Route path="/productos" element={<ProductosList />} />
          <Route path="/productos/nuevo" element={<ProductoForm />} />
          <Route path="/productos/editar/:codigo" element={<EditarProducto />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
