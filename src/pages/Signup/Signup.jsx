import { Link } from "react-router-dom";
function Signup() {
  return (
    <>
      {/* <!-- sign up --> */}
      <section className="bg-primary pt-5">
        <h2 className="text-center fst-italic fw-bold fs-1  text-white p-5">
          Sign In or Sign Up
        </h2>
        <div className="container">
          <div className="row g-5 ">
            <div className="col-lg-6 text-center mb-5">
              <div className="card d-flex align-items-center justify-content-center p-5">
                <img
                  src="/assets/images/photo/signupImage1.jpg"
                  className="card-img-top  signup"
                  alt="..."
                />
                <div className="card-body">
                  <h5 className="card-title fs-4 fw-semibold">Customers</h5>
                  <p className="card-text">
                    Immerse yourself in a foreign culture—we'll find a owner
                    family or other accommodation for your time abroad.
                  </p>
                  <Link  to="/signin" className="btn btn-primary px-5 py-2">
                    Sign Up <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6 text-center mb-5">
              <div className="card d-flex align-items-center justify-content-center p-5">
                <img
                  src="/assets/images/photo/signupImage.jpg"
                  className="card-img-top  signup"
                  alt="..."
                />
                <div className="card-body">
                  <h5 className="card-title fs-4 fw-semibold">Owners</h5>
                  <p className="card-text">
                    Experience the joy of cultural connection by becoming a
                    owner for customers from all over the world.{" "}
                  </p>
                  <Link to="/OwnerSignup" className="btn btn-primary px-5 py-2">
                    Sign Up <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Signup;
