import Navbar from './components/navbar';
import AlumnoCard from './components/AlumnoCard';

function App() {
  return (
    <div className="bg-light min-vh-100 pb-5">
      <Navbar />

      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center bg-white p-4 rounded-4 shadow-sm mb-4">
          <div>
            <h2 className="fw-bold text-dark mb-1">Directorio de Alumnos</h2>
            <p className="text-muted mb-0 small">
              Gestión general de estudiantes inscritos • <strong>15 registros</strong>
            </p>
          </div>
          <div className="mt-3 mt-md-0">
            <button className="btn btn-primary rounded-pill px-4 fw-semibold shadow-sm">
              + Nuevo Alumno
            </button>
          </div>
        </div>

        <div className="row">
          <AlumnoCard
            nombre="Daniel Puccio"
            carrera="Desarrollo de Software"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Maria Perez"
            carrera="Diseño Gráfico"
            estado="Inactivo"
          />
          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administración Industrial"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Lucía Fernández"
            carrera="Mecatrónica Industrial"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Jorge Quispe"
            carrera="Soporte y Mantenimiento de Equipos"
            estado="Inactivo"
          />
          <AlumnoCard
            nombre="Valeria Torres"
            carrera="Seguridad Industrial y Prevención de Riesgos"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Andrés Huamán"
            carrera="Electricidad Industrial"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Camila Rojas"
            carrera="Ingeniería de Software con IA"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Mateo Silva"
            carrera="Mecánica Automotriz"
            estado="Inactivo"
          />

          <AlumnoCard
            nombre="Sofía Paredes"
            carrera="Logística y Almacenes"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Diego Vargas"
            carrera="Redes y Seguridad Informática"
            estado="Inactivo"
          />
          <AlumnoCard
            nombre="Elena Castro"
            carrera="Control de Calidad y Procesos"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Fernando Díaz"
            carrera="Soldadura Estructural"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Gabriela Morales"
            carrera="Diseño Gráfico Digital"
            estado="Matriculado"
          />
          <AlumnoCard
            nombre="Ricardo Flores"
            carrera="Electrónica Industrial"
            estado="Inactivo"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
