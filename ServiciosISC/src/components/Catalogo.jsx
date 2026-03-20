function Catalogo({ servicios }) {
  return (
    <main>
      <h2>Pregunte por nuestro catalogo, bueno, bonito y barato</h2>
      
      <div id="catalogo-container">
        {servicios.map((servicio, index) => (
          <div 
            key={index} 
            className={`servicio-card ${servicio.precio > 1000 ? 'servicio-caro' : ''}`}
          >
            <img src={servicio.foto} alt={servicio.nombre} />
            <h3>{servicio.nombre}</h3>
            <p>{servicio.descripcion}</p>
            <strong>Precio: ${servicio.precio} MXN</strong>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Catalogo;