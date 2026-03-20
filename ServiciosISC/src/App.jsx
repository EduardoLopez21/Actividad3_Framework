import { useState, useEffect } from 'react';
import Menu from './components/Menu';
import Inicio from './components/Inicio';
import Catalogo from './components/Catalogo';
import Alta from './components/Alta';
import './index.css';

function App() {
  const [vista, setVista] = useState('inicio');
  const [servicios, setServicios] = useState([]);

 useEffect(() => {
    localStorage.clear(); 

    const guardados = JSON.parse(localStorage.getItem('servicios'));
    
    if (guardados && guardados.length > 0) {
      setServicios(guardados);
    } else {
      const serviciosIniciales = [
        { nombre: "Mantenimiento Preventivo", descripcion: "Limpieza de hardware y optimización.", precio: 500, foto: "https://www.stelorder.com/wp-content/uploads/2022/01/portada-mantenimiento-correctivo.jpg" },
        { nombre: "Instalación de Redes", descripcion: "Cableado estructurado para oficinas.", precio: 7500, foto: "https://sevillasistemas.com/wp-content/uploads/2023/11/Que-es-una-instalacion-de-redes.jpg.webp" },
        { nombre: "Desarrollo Web a Medida", descripcion: "Páginas web corporativas y tiendas.", precio: 7500, foto: "https://www.appandweb.es/wp-content/uploads/2022/04/post-etapasdesarrollo-Appandweb.jpg" },
        { nombre: "Formateo de PC", descripcion: "Instalación de SO y paquetería.", precio: 400, foto: "https://i.ytimg.com/vi/kTEAlfONnrk/maxresdefault.jpg" },
        { nombre: "Respaldo de Datos", descripcion: "Backup en la nube o disco físico.", precio: 600, foto: "https://www.wikihow.com/images_en/thumb/d/d4/Back-Up-Data-Step-1-Version-2.jpg/v4-460px-Back-Up-Data-Step-1-Version-2.jpg" },
        { nombre: "Configuración de Servidores", descripcion: "Windows Server o Linux.", precio: 3500, foto: "https://mx-media.hptiendaenlinea.com/wysiwyg/use_1_15.jpg" },
        { nombre: "Asesoría IT", descripcion: "Consultoría por hora.", precio: 300, foto: "https://www.possibleinc.com/wp-content/uploads/2022/03/Consultoria-Tecnologica-IT-Possible-inc-1024x617.jpg" },
        { nombre: "Recuperación de Archivos", descripcion: "Recuperación de discos dañados.", precio: 1200, foto: "https://www.softzone.es/app/uploads-softzone.es/2016/06/recuperar-archivos-borrados.jpg?x=500&y=295&quality=80" },
        { nombre: "Venta de Licencias", descripcion: "Antivirus y Office original.", precio: 800, foto: "https://licencias1234.wordpress.com/wp-content/uploads/2013/05/1334599126_354430011_1-fotos-de-venta-de-licencias-de-software.jpg" },
        { nombre: "Auditoría de Seguridad", descripcion: "Análisis de vulnerabilidades.", precio: 4000, foto: "https://safety-construction.com/wp-content/uploads/2025/04/auditoria-en-seguridad-y-salud-ocupacional.jpg" }
      ];
      setServicios(serviciosIniciales);
      localStorage.setItem('servicios', JSON.stringify(serviciosIniciales));
    }
  }, []);

  const agregarServicio = (nuevo) => {
    const actualizados = [...servicios, nuevo];
    setServicios(actualizados);
    localStorage.setItem('servicios', JSON.stringify(actualizados));
    setVista('catalogo');
  };

  return (
    <div>
      <Menu setVista={setVista} />
      {vista === 'inicio' && <Inicio />}
      {vista === 'catalogo' && <Catalogo servicios={servicios} />}
      {vista === 'alta' && <Alta agregarServicio={agregarServicio} />}
    </div>
  );
}

export default App; 