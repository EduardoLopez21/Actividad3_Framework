// src/components/Inicio.jsx

function Inicio() {
  return (
    <main>
      <h2>Bienvenidos a nuestro portafolio de servicios de Ingeniería en Sistemas Computacionales</h2>
      
      <p>Integrantes de Equipo: Eduardo Lopez Martinez y Luis Antonio Arguello Escutia</p>
      
      <p>Estudiantes de Ingeniería en Sistemas Computacionales. Tenemos experiencia en desarrollo web, administración de sistemas y soporte técnico. Nuestro objetivo es brindar soluciones tecnológicas eficientes y personalizadas para nuestros clientes.</p>
      
      <img 
        src="https://i.pinimg.com/736x/9f/d2/77/9fd277fcef8d9dcc5db2f87dac11485d.jpg" 
        className="imagen" 
        alt="Internet Explorer Memorial" 
      />
      <p className="parrafo">Imagen conmemorativa a internet explorer, era muy lento pero lo amamos igual, RIP IE</p>

      <div className="validador">
        <img src="https://jigsaw.w3.org/css-validator/images/vcss" alt="¡CSS Válido!" />
        <img src="https://www.w3.org/Icons/valid-html40" alt="¡HTML Válido!" />
      </div>
    </main>
  );
}

export default Inicio;