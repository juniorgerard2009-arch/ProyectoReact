const Navbar = () => {
  return (
    <nav
      className="navbar navbar-dark shadow-sm mb-4 py-3"
      style={{ background: 'linear-gradient(90deg, #003366 0%, #0055a5 100%)' }}
    >
      <div className="container">
        <span className="navbar-brand mb-0 h1 d-flex align-items-center fw-bold">
          <span className="bg-white text-primary rounded-3 px-2 py-1 me-2 fs-6 fw-bolder">
            SENATI
          </span>
          Sistema de Matrícula
        </span>
        <div className="d-flex align-items-center gap-3">
          <span className="text-white-50 small d-none d-md-inline">
            Periodo 2026-I
          </span>
          <button className="btn btn-outline-light btn-sm rounded-pill px-3">
            Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
