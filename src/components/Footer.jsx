import React from "react";

const Footer = () => {
  return (
    <footer
      className="bg-dark text-white py-3"
      style={{
        position: "fixed",
        bottom: 0,
        width: "100%",
        left: 0,
        zIndex: 1000,
      }}
    >
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <span>&copy; {new Date().getFullYear()} Jose Rizal Website</span>
        <div className="mt-2 mt-md-0">
          <a href="#" className="text-white text-decoration-none me-3">Privacy Policy</a>
          <a href="#" className="text-white text-decoration-none me-3">Terms of Use</a>
          <a href="#" className="text-white text-decoration-none">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
