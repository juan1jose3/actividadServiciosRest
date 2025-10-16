import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface Producto {
  codigo: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
}

export default function ProductosList() {
  const [productos, setProductos] = useState<Producto[]>([]);

  const cargarProductos = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/productos");
      const data = res.data;

      if (Array.isArray(data)) {
        setProductos(data);
      } else if (Array.isArray(data.Productos)) {
        setProductos(data.Productos);
      } else {
        setProductos([]);
      }
    } catch (error) {
      console.error("Error al obtener productos:", error);
      setProductos([]);
    }
  };

  const eliminarProducto = async (codigo: number) => {
    if (!confirm("¿Seguro que quieres eliminar este producto?")) return;
    try {
      await axios.delete(`http://127.0.0.1:5000/productos/${codigo}`);
      alert("Producto eliminado correctamente");
      cargarProductos();
    } catch (error) {
      console.error(error);
      alert("Error al eliminar el producto");
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Lista de Productos</h2>
      
      <Link to="/productos/nuevo">
        <button className="btn btn-success mb-3">Agregar Producto</button>
      </Link>

      {productos.length === 0 ? (
        <p>No hay productos disponibles</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover neon-table">
            <thead className="table-dark">
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.codigo}>
                  <td>{p.codigo}</td>
                  <td>{p.nombre}</td>
                  <td>{p.descripcion}</td>
                  <td>{p.precio}</td>
                  <td>{p.stock}</td>
                  <td>
                    <Link to={`/productos/editar/${p.codigo}`}>
                      <button className="btn btn-primary btn-sm me-2">Editar</button>
                    </Link>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => eliminarProducto(p.codigo)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
