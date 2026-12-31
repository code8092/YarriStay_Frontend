import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="top mb-2">
      <div className="navbar navbar-expand-lg  py-1 px-4 border-bottom bg-white head">
        <div className="container-fluid m-0 p-0">
          <span className="d-flex  align-items-center animate__animated animate__backInLeft ">
            <img
              src="/assets/images/photo/logo1.png"
              className="logo "
              alt="N/A"
            />
            <Link to="/" className="navbar-brand fw-bold fs-3 logo-text">
              YaariStay
            </Link>
          </span>
          <div
            className={`navbar-nav text-dark fw-semibold d-flex align-items-center gap-3 navigations ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            <Link to="/" className="nav-item nav-link  nav-text ">
              Home
            </Link>
            <span className="d-flex align-items-center  gap-1 nav-show ">
              <i className="bi bi-houses "></i>
              <Link to="/rooms" className="nav-item nav-link ">
                Rooms
              </Link>
            </span>
            <span className="d-flex align-items-center gap-1 nav-show ">
              <i className="bi bi-person "></i>
              <Link to="/customer" className="nav-item nav-link ">
                Customers
              </Link>
            </span>
            <span className="d-flex align-items-center  gap-1 nav-show ">
              <i className="bi bi-person-circle "></i>
              <Link to="/owner" className="nav-item nav-link ">
                Owners
              </Link>
            </span>
            <span className="d-flex align-items-center  gap-1 nav-show ">
              <i class="bi bi-person-fill"></i>
              <Link to="/adminlogin" className="nav-item nav-link ">
                Admin
              </Link>
            </span>
            <span className="d-flex gap-1">
              <Link to="/login" className=" btn btn-primary rounded-4">
                Login
              </Link>
            </span>
          </div>
          <div className="toggle-menu" onClick={() => setMenuOpen(!menuOpen)}>
            <i className="fa-solid fa-list icon"></i>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
