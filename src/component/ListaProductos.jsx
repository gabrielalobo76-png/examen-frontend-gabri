
import { useState, useEffect } from "react";


const URL = import.meta.env.VITE_API_URL;
function ListaProductos() {

  const [productos, setProductos] = useState([]);

  useEffect(() => {
    async function obtenerProductos() {
      const response = await fetch(URL);
      const datos = await response.json();
      setProductos(datos);
    };
    obtenerProductos();
  }, []);

  return (
    <>
      <h2>Lista de Productos</h2>

      <ul>
        {productos.map((e) => (
          <li key={e.id}>
            {e.nombre} --- {e.precio}
          </li>
        ))}</ul>
    </>
  );
}
export default ListaProductos;