import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <div className="mark  m-0 d-flex align-items-center  px-5 py-1">
        <marquee behavior="scroll" direction="right">
          <h6 className="text-center  px-5 mt-5 m-0 mark-content">
            © YaariStay help to find customers in need of accommodation. ©
          </h6>
        </marquee>
      </div>
      {/* carousel  */}
      <div
        className="carousel slide m-0 p-0 sildecarousel"
        id="sildecarouselAutoplaying"
        data-bs-ride="carousel"
        data-bs-interval="3000"
      >
        <div className="carousel-inner">
          <div className="carousel-item active img-slide">
            <img
              className="w-100 carousal   "
              src="/assets/images/photo/carousel1.jpg"
              alt=""
            />
          </div>
          <div className="carousel-item">
            <img
              className="w-100 carousal"
              src="/assets/images/photo/carousel1.jpg"
              alt=""
            />
          </div>
          <div className="carousel-item">
            <img
              className="w-100 carousal"
              src="/assets/images/photo/carousel2.jpg"
              alt=""
            />
          </div>
          <div className="carousel-item">
            <img
              className="w-100 carousal"
              src="/assets/images/photo/carousel3.jpg"
              alt=""
            />
          </div>
          <div className="carousel-item">
            <img
              className="w-100 carousal"
              src="/assets/images/photo/carousel4.jpg"
              alt=""
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#sildecarouselAutoplaying"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#sildecarouselAutoplaying"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon text-dark"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* <!-- model --> */}
      {/* <!-- <div className="modalPop">
    <div className="modal-box">
      <img src="./image/modal.jpg" className="" alt="" />
      <button type="button" className="btn-close btnTag" aria-label="Close"></button>
    </div>
  </div> --> */}
      {/* <!-- serving --> */}
      <div className="container-fluid bg-color">
        <div className="row py-3 ">
          <h2 className="fs-1 fw-bold text-center  ">
            Serving Everyone in the <br /> Housing Ecosystem
          </h2>
          <span className="row py-5">
            <div className="col-lg-6 text-center d-flex flex-column align-items-center justify-content-center gap-1 mb-3 serving">
              <img
                src="/assets/images/photo/signupImage1.jpg"
                className="serve-img"
                alt=""
              />
              <h3 className="fs-3 fw-semibold">Customers</h3>
              <p className="fs-6 px-5">
                Find safe housing and support while adjusting to life in a new
                place.
              </p>
              <Link
                to="/customer"
                className="text-decoration-none border  p-2 px-3 rounded fs-5 border-primary "
              >
                Learn More
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
            <div className="col-lg-6 text-center d-flex flex-column align-items-center justify-content-center gap-1 serving">
              <img
                src="/assets/images/photo/signupImage.jpg"
                className="serve-img"
                alt=""
              />
              <h3 className="fs-3 fw-semibold">Owners</h3>
              <p className="fs-6 px-5">
                Welcome customers into your PG , Flat and Hostel with peaceful
                environment.
              </p>
              <Link
                to="/owner"
                className="text-decoration-none border  p-2 px-3 rounded fs-5 border-primary "
              >
                Learn More <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </span>
        </div>
      </div>
      {/* age housing */}
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-6">
            <img
              src="/assets/images/photo/age-Image.jpg"
              className="img-pricing"
              alt=""
            />
          </div>
          <div className="col-lg-6  p-5 d-flex align-items-center flex-column  justify-content-center ">
            <h2 className="text-responsive">
              The Right Housing, For Every Age
            </h2>
            <span>
              <p>
                We provide tailored housing solutions for students of all ages:
              </p>
              <p>
                <strong>Under 18:</strong> Safe, structured environments with
                added support.
              </p>
              <p className="">
                <strong>Over 18:</strong> Flexible and independent housing for
                more experienced customers.
              </p>
            </span>
          </div>
        </div>
      </div>
      {/* <!-- container pricng --> */}
      <div className="container-fluid">
        <div className="row pricing-revese-responsive m-0">
          <div className="col-lg-6 bg-white p-5 d-flex align-items-center flex-column  justify-content-center">
            <h2 className="text-responsive">
              Transparent Pricing for Peace of Mind
            </h2>
            <p className="">
              Find the perfect housing option to match your budget, with no
              hidden fees. Our clear pricing makes planning your journey simple
              and stress-free.
            </p>
          </div>
          <div className="col-lg-6 bg-white ">
            <img
              src="/assets/images/photo/img-pricing.webp"
              className="img-pricing"
              alt=""
            />
          </div>
        </div>
      </div>

      <section>
        <div className="container-fluid bg-primary container-height">
          <div className="d-flex flex-column text-center p-2  justify-content-center align-items-center text-white ">
            <h2 className="coustmer-text ">Find Your Place to Call Home</h2>
            <p className="fw-light fs-5 coustmer-text-paragrah ">
              Explore housing opportunities in vibrant cities and welcoming
              communities worldwide.
            </p>
            <span className="d-flex gap-2">
              <Link to="/signup">
                {" "}
                <button className="btn btn-light fs-5 fw-semibold mt-2 ">
                  Find Rooms
                </button>
              </Link>
              <Link to="/owner" className="btn1">
                {" "}
                <button className="btn  fs-5 fw-semibold mt-2 border-white text-white ">
                  Become A Owner
                </button>
              </Link>
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
export default Home;
