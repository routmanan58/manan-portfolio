import { useState } from "react";

function Navbar() {

  const [menuOpen, setMenuOpen] =
    useState(false);


  const closeMenu = () => {
    setMenuOpen(false);
  };


  return (

    <nav className="navbar navbar-expand-lg fixed-top portfolio-navbar">

      <div className="container">

        <a
          href="#home"
          className="navbar-brand"
          onClick={closeMenu}
        >

          <span className="brand-logo">
            M
          </span>

          Manan Rout

        </a>


        <button
          className="navbar-toggler"
          type="button"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >

          <span className="navbar-toggler-icon"></span>

        </button>


        <div
          className={
            `collapse navbar-collapse ${
              menuOpen ? "show" : ""
            }`
          }
        >

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a
                href="#home"
                className="nav-link"
                onClick={closeMenu}
              >
                Home
              </a>
            </li>


            <li className="nav-item">
              <a
                href="#about"
                className="nav-link"
                onClick={closeMenu}
              >
                About
              </a>
            </li>


            <li className="nav-item">
              <a
                href="#skills"
                className="nav-link"
                onClick={closeMenu}
              >
                Skills
              </a>
            </li>


            <li className="nav-item">
              <a
                href="#projects"
                className="nav-link"
                onClick={closeMenu}
              >
                Projects
              </a>
            </li>


            <li className="nav-item">
              <a
                href="#education"
                className="nav-link"
                onClick={closeMenu}
              >
                Education
              </a>
            </li>


            <li className="nav-item">
              <a
                href="#certifications"
                className="nav-link"
                onClick={closeMenu}
              >
                Certifications
              </a>
            </li>


            <li className="nav-item">
              <a
                href="#contact"
                className="nav-link"
                onClick={closeMenu}
              >
                Contact
              </a>
            </li>

          </ul>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;