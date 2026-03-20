import { useState } from 'react';

function Alta({ agregarServicio }) {
  const [form, setForm] = useState({ nombre: '', descripcion: '', precio: '', foto: '' });
  const [errores, setErrores] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let errs = [];

    if (!form.nombre) errs.push("Falta el nombre.");
    if (form.descripcion.length < 5) errs.push("Descripción muy corta.");
    if (isNaN(form.precio) || form.precio <= 0) errs.push("Precio inválido.");
    if (!form.foto.includes("http")) errs.push("URL inválida.");

    if (errs.length > 0) {
      setErrores(errs);
      return;
    }

    agregarServicio({ ...form, precio: parseFloat(form.precio) });
    alert("¡Agregado con éxito!");
  };

  return (
    <main className="contenedor-formulario">
      <h2>Formulario de Registro</h2>
      
      {errores.length > 0 && (
        <section id="alertas">
          {errores.map((err, index) => <p key={index}>{err}</p>)}
        </section>
      )}

      <form id="form-alta" onSubmit={handleSubmit}>
        <div className="grupo-input">
          <label>Nombre del Servicio:</label>
          <input type="text" name="nombre" onChange={handleChange} placeholder="Ej. Instalación..." />
        </div>
        <div className="grupo-input">
          <label>Descripción corta:</label>
          <input type="text" name="descripcion" onChange={handleChange} />
        </div>
        <div className="grupo-input">
          <label>Precio (MXN):</label>
          <input type="number" name="precio" onChange={handleChange} />
        </div>
        <div className="grupo-input">
          <label>URL de la imagen:</label>
          <input type="text" name="foto" onChange={handleChange} />
        </div>
        
        <button type="submit" className="btn-guardar">Guardar Servicio</button>
      </form>
    </main>
  );
}

export default Alta;