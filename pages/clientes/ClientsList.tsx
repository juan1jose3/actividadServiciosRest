import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface Cliente {
  codigo: number;
  nombre: string;
  apellido:string;
  email: string;
  telefono: string;
  direccion: string;
}

export default function ClientesList() {
  const [clientes, setClientes] = useState<Cliente[]>([]);

  const cargarClientes = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/clientes");
      setClientes(res.data.clientes);
    } catch (error) {
      console.error("Error al obtener clientes:", error);
    }
  };

  const eliminarCliente = async (codigo: number) => {
    if (!confirm("¿Seguro que quieres eliminar este cliente?")) return;
    try {
      await axios.delete(`http://127.0.0.1:5000/clientes/${codigo}`);
      alert("Cliente eliminado correctamente");
      cargarClientes();
    } catch (error) {
      console.error(error);
      alert("Error al eliminar el cliente");
    }
  };

  useEffect(() => {
    cargarClientes();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Lista de Clientes</h2>

      <div className="d-flex justify-content-end mb-3">
        <Link to="/clientes/nuevo" className="btn btn-success">
          Agregar Cliente
        </Link>
      </div>

      <div className="table-responsive">
        <table className="table table-hover neon-table">
          <thead className="table-primary">
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th>Dirección</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((c) => (
              <tr key={c.codigo}>
                <td>{c.codigo}</td>
                <td>{c.nombre}</td>
                <td>{c.apellido}</td>
                <td>{c.email}</td>
                <td>{c.telefono}</td>
                <td>{c.direccion}</td>
                <td>
                  <Link
                    to={`/clientes/editar/${c.codigo}`}
                    className="btn btn-warning btn-sm me-2"
                  >
                    Editar
                  </Link>
                  <button
                    onClick={() => eliminarCliente(c.codigo)}
                    className="btn btn-danger btn-sm"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
