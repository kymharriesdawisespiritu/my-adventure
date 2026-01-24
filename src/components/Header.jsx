import React from "react";

const Header = ({ onSelect }) => {
  const handleClick = (type) => {
    onSelect(type);
    // Auto-close offcanvas on mobile
    import("bootstrap/dist/js/bootstrap.bundle.min.js").then((bootstrap) => {
      const offcanvasEl = document.getElementById("offcanvasMenu");
      const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
      if (bsOffcanvas) bsOffcanvas.hide();
    });
  };

  return (
    <>
      {/* Navbar – mobile only */}
      <nav className="navbar navbar-dark bg-dark px-3 d-lg-none">
        <span className="navbar-brand fw-bold">Jose Rizal</span>

        <button
          className="btn btn-outline-light"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasMenu"
          aria-controls="offcanvasMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
      </nav>

      {/* Offcanvas – mobile */}
      <div
        className="offcanvas offcanvas-start"
        tabIndex="-1"
        id="offcanvasMenu"
        aria-labelledby="offcanvasMenuLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasMenuLabel">Menu</h5>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="list-unstyled">
            <li className="mb-2">
              <button className="btn btn-link text-dark" onClick={() => handleClick("biography")}>
                Biography
              </button>
            </li>
            <li className="mb-2">
              <button className="btn btn-link text-dark" onClick={() => handleClick("achievements")}>
                Achievements
              </button>
            </li>
            <li className="mb-2">
              <button className="btn btn-link text-dark" onClick={() => handleClick("quote")}>
                Random Quote
              </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Header;
