import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer>
      <div className="container-fluid mt-1 ">
        <div className="row pt-2 px-3 py-4 bg-color">
          <div className="col-lg-3 d-flex flex-column  gap-2">
            <span className="d-flex  align-items-center animate__animated animate__backInLef ">
              <img
                src="/assets/images/photo/logo1.png"
                className="logo "
                alt="N/A"
              />
              <Link to="/" className="navbar-brand fw-bold fs-3 logo-text">
                YaariStay
              </Link>
            </span>
            <p className="footer-content">
              Find your perfect accommodation with us. We connect customers with
              owners offering flat , PG and hostel.
            </p>
          </div>
          <div className="col-lg-3 d-flex flex-column gap-1 footer-links">
            <h4 className="pb-1">Who Where Serve</h4>
            <Link to="/owner" className="footer-text">
              Owners
            </Link>
            <Link to="/customer" className="footer-text padding">
              Customers
            </Link>
          </div>
          <div className="col-lg-3 d-flex flex-column gap-1 footer-links">
            <h4 className="pb-1">Our Services</h4>
            <a href="" className="footer-text">
              Room Advertising
            </a>
            <a href="" className="footer-text">
              Room Consultation
            </a>
            <a href="" className="footer-text">
              Room Viewing
            </a>
            <a href="" className="footer-text padding">
              Room Search
            </a>
          </div>

          <div className="col-lg-3  d-flex flex-column gap-1 footer-links">
            <h4 className="pb-1">Learn More</h4>
            <a href="" className="footer-text">
              About YaariStay
            </a>

            {/* <p className="footer-text m-0 mt-2 ">
              Stay Updated :-
              <div className="input-group m-0 p-0">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your email"
                />
                <button
                  className="btn btn-danger"
                  type="button"
                  id="button-addon2"
                >
                  Subscribe
                </button>
              </div>
            </p> */}
          </div>
        </div>
      </div>

      <div className=" py-3 px-4 fw-bold bg-white text-center">
        © 2025 YaariStay. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
