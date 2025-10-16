import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditarProducto() {
  const { codigo } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
  });

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:5000/productos/${codigo}`)
      .then((res) => setProducto(res.data.producto[0]))
      .catch((err) => console.error(err));
  }, [codigo]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProducto({ ...producto, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.put(`http://127.0.0.1:5000/productos/${codigo}`, producto);
      alert("Producto actualizado correctamente");
      navigate("/productos");
    } catch (error) {
      console.error(error);
      alert("Error al actualizar el producto");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="text-center mb-4">Editar Producto</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              className="form-control"
              required
              value={producto.nombre}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="descripcion"
              placeholder="Descripción"
              className="form-control"
              required
              value={producto.descripcion}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <input
              type="number"
              name="precio"
              placeholder="Precio"
              className="form-control"
              required
              value={producto.precio}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <input
              type="number"
              name="stock"
              placeholder="Stock"
              className="form-control"
              required
              value={producto.stock}
              onChange={handleChange}
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Guardar Cambios
          </button>
        </form>
      </div>
    </div>
  );
}
