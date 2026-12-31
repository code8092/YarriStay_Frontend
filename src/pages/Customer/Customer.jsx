import { Link } from "react-router-dom";
function Customer(){
    return (
      <>
        <section>
          <div className="container-fluid bg-primary customer-container">
            <div className="d-flex flex-column text-center gap-1 justify-content-center align-items-center text-white container-height">
              <h5 className="fw-bold mb-0">Coustmers</h5>
              <h2 className="coustmer-text ">
                Your Perfect Housing <br /> Starts Here
              </h2>
              <p className="fw-light fs-5 ">
                Safe, supportive, and tailored to your needs—discover why
                coustmer choose YaariStay for
                <br /> their housing journey.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="container-fluid">
            <div className=" m-4 d-flex  gap-3 customerHomestay">
              <div className="col-lg-6 ">
                <img
                  src="/assets/images/photo/customerPgae.webp"
                  className="w-100"
                  alt=""
                />
              </div>
              <div className="col-lg-6 Homestay p-5">
                <h3>HomeStay</h3>
                <h3 className="fs-1 fw-bold HomestayText">
                  A Home Away <br /> From Home
                </h3>
                <p className="p-text ">
                  Experience the warmth and support of living with a owner
                  family. Our Homestay program connects customer with vetted
                  families to provide safe and enriching cultural experiences.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container-fluid bg-primary">
            <div className="d-flex flex-column text-center  justify-content-center align-items-center text-white container-height">
              <h2 className="coustmer-text ">
                Find Your Perfect coustmer <br /> Housing Today
              </h2>
              <p className="fw-light fs-5">
                Explore safe, supportive, and tailored options for your housing
                journey.
              </p>
              <span>
                <Link to="/signin">
                  {" "}
                  <button className="btn btn-light fs-5 fw-semibold mt-2">
                    Get Started Now
                  </button>
                </Link>
                <Link to="/signin">
                  {" "}
                  <button className="btn btn-light fs-5 fw-semibold mt-2">
                    Go to Dashboard
                  </button>
                </Link>
              </span>
            </div>
          </div>
        </section>
      </>
    );
}
export default Customer;