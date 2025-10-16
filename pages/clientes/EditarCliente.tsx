import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditarCliente() {
  const { codigo } = useParams();
  const navigate = useNavigate();
  const [cliente, setCliente] = useState({
    nombre: "",
    apellido:"",
    email: "",
    telefono: "",
    direccion: "",
  });

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:5000/clientes/${codigo}`)
      .then((res) => setCliente(res.data.cliente[0]))
      .catch((err) => console.error(err));
  }, [codigo]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCliente({ ...cliente, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.put(`http://127.0.0.1:5000/clientes/${codigo}`, cliente);
      alert("Cliente actualizado correctamente");
      navigate("/clientes");
    } catch (error) {
      console.error(error);
      alert("Error al actualizar el cliente");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm mx-auto" style={{ maxWidth: "500px" }}>
        <h2 className="text-center mb-4">Editar Cliente</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              className="form-control"
              value={cliente.nombre}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="apellido"
              placeholder="Apellido"
              className="form-control"
              value={cliente.apellido}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Correo"
              className="form-control"
              value={cliente.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="telefono"
              placeholder="Teléfono"
              className="form-control"
              value={cliente.telefono}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="direccion"
              placeholder="Dirección"
              className="form-control"
              value={cliente.direccion}
              onChange={handleChange}
              required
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
