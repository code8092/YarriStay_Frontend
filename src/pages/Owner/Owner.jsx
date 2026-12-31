import { Link } from "react-router-dom";
function Owner() {
  return (
    <>
      <section>
        <div className="container-fluid bg-primary customer-container">
          <div className="d-flex flex-column text-center gap-1 justify-content-center align-items-center text-white container-height">
            <h5 className="fw-bold mb-0">Become a Owner</h5>
            <h1 className="coustmer-text OpenHome">
              Open Your Home to <br />
              Opportunity
            </h1>
            <p className="fw-light fs-5 textSize ">
              Join a trusted network of owners and create life-changing
              experiences for customer in new community.
            </p>
            <span>
              <Link to="/ownersignup">
                {" "}
                <button className="btn btn-light fs-5 fw-semibold mt-2">
                  Become a Owner Today
                </button>
              </Link>
              {/* <Link to="/ownerdashboard">
                {" "}
                <button className="btn btn-light fs-5 fw-semibold mt-2">
                  Go to OwnerDashboard 
                </button>
              </Link> */}
            </span>
          </div>
        </div>
      </section>

      <section>
        <div className="container-fluid">
          <div className=" m-5 d-flex  gap-3 OwnerSafety">
            <div className="col-lg-6 ">
              <img
                src="/assets/images/photo/ownerSidePic.jpg"
                className="w-100"
                alt=""
              />
            </div>
            <div className="col-lg-6 p-4">
              <h3 className="fs-1 fw-bold">
                Safety and Vetting <br /> Process
              </h3>
              <p>We prioritize the safety of both Customers and Owners:</p>
              <ul>
                <li>Background checks for all owners.</li>
                <li> In-home interviews to ensure safety.</li>
                <li>
                  {" "}
                  Transparency: Review customer profiles before placement.
                </li>
                <li> Ongoing support to ensure a positive experience.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container-fluid bg-primary">
          <div className="d-flex flex-column text-center  justify-content-center align-items-center text-white container-height">
            <h2 className="coustmer-text ">Ready to Become a owner?</h2>
            <p className="fw-light fs-5">
              Join a trusted global network of owners and make a difference in
              customers’ lives.
            </p>
            <Link to="/OwnerSignup">
              {" "}
              <button className="btn btn-light fs-5 fw-semibold mt-2">
                Sign In to Owner
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Owner;
