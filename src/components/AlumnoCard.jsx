const AlumnoCard = ({ nombre, carrera, estado }) => {
  const esMatriculado = estado === 'Matriculado';

  const iniciales = nombre
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div
        className={`card border-0 shadow-sm h-100 rounded-4 overflow-hidden border-top border-4 ${
          esMatriculado ? 'border-success' : 'border-secondary'
        }`}
      >
        <div className="card-body p-4 d-flex flex-column justify-content-between">
          <div className="d-flex align-items-center mb-3">
            <div
              className={`rounded-circle d-flex align-items-center justify-content-center fw-bold me-3 flex-shrink-0 ${
                esMatriculado
                  ? 'bg-primary bg-opacity-10 text-primary'
                  : 'bg-secondary bg-opacity-10 text-secondary'
              }`}
              style={{ width: '48px', height: '48px', fontSize: '1.1rem' }}
            >
              {iniciales}
            </div>
            <div>
              <h5 className="card-title mb-0 fw-bold text-dark">{nombre}</h5>
              <small className="text-muted">Estudiante</small>
            </div>
          </div>

          <div className="mb-3">
            <span
              className="d-block text-uppercase text-muted fw-semibold"
              style={{ fontSize: '0.7rem', letterSpacing: '0.5px' }}
            >
              Carrera Profesional
            </span>
            <p className="card-text text-secondary fw-medium mb-0">
              {carrera}
            </p>
          </div>

          <div className="pt-3 border-top d-flex justify-content-between align-items-center">
            <span
              className={`badge rounded-pill px-3 py-2 fw-semibold ${
                esMatriculado
                  ? 'bg-success bg-opacity-10 text-success'
                  : 'bg-secondary bg-opacity-10 text-secondary'
              }`}
            >
              ● {estado}
            </span>

            <div className="d-flex gap-2">
              <button className="btn btn-sm btn-light text-warning fw-semibold border rounded-3 px-2">
                Editar
              </button>
              <button className="btn btn-sm btn-light text-danger fw-semibold border rounded-3 px-2">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumnoCard;
