import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ProductoForm() {
  const navigate = useNavigate();
  const [producto, setProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProducto({ ...producto, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:5000/productos", producto, {
        headers: { "Content-Type": "application/json" },
      });
      alert("Producto agregado exitosamente");
      navigate("/productos");
    } catch (error) {
      console.error(error);
      alert("Error al agregar el producto");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="text-center mb-4">Agregar Producto</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              className="form-control"
              value={producto.nombre}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="descripcion"
              placeholder="Descripción"
              className="form-control"
              value={producto.descripcion}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="number"
              name="precio"
              placeholder="Precio"
              className="form-control"
              min={80}
              value={producto.precio}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="number"
              name="stock"
              placeholder="Stock"
              className="form-control"
              min={1}
              value={producto.stock}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Guardar
          </button>
        </form>
      </div>
    </div>
  );
}
