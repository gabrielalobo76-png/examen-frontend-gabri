import { useState } from "react";

function FormularioProducto() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const response = await fetch(
      "https://primer-commit-u8yf.onrender.com/api/productos",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          precio: Number(precio),
        }),
      }
    );

    const data = await response.json();
    console.log(data);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="number"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />

        <button type="submit">Agregar producto</button>
      </form>
    </>
  );
}

export default FormularioProducto;