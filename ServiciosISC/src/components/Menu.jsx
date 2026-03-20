function Menu({ setVista }) {
  return (
    <header>
      <h1>Servicios de Ingeniería en Sistemas Computacionales</h1>
      <nav>
        <button onClick={() => setVista('inicio')}>Inicio</button>
        <button onClick={() => setVista('catalogo')}>Servicios</button>
        <button onClick={() => setVista('alta')}>Agregar Servicio</button>
      </nav>
    </header>
  );
}

// ESTA ES LA LÍNEA QUE TE FALTA Y ESTÁ CAUSANDO EL ERROR:
export default Menu;