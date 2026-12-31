import { apiFetch } from "../../api";
import { API_URL } from "../../config";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function Rooms() {
  const [data, setData] = useState([]);
  async function handleFetcheData() {
    try {
      let customerToken = localStorage.getItem("customer_token");
      // let customerId = localStorage.getItem("customer_id");

      const apiResponse = await apiFetch(`${API_URL}/properties`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${customerToken}`,
        },
      });
      const apiData = await apiResponse.json();
      console.log(apiData);
      if (apiData.status == 200) {
        setData(apiData.body);
      } else {
        //
      }
    } catch (error) {
      console.error("Signup failed:", error);
    }
  }

  console.log(data);

  useEffect(() => {
    handleFetcheData();
  }, []);

  return (
    <>
      {/* <!-- searching here  --> */}
      <div className="container-fluid bg-light customer-container">
        <div className="row p-4 d-flex align-items-center ">
          <span className="col-lg-4 ">
            <form action="" className="d-flex align-items-center form-design">
              <i className="bi bi-search search-icon fs-6"></i>
              <input
                type="search"
                className="input-text w-100"
                placeholder="Where are you looking?"
              />
            </form>
          </span>
          <span className="col-lg-4 ">
            <div className="d-flex align-items-center gap-1  form-design">
              <a className="text-decoration-none text-nowrap fs-5 monthly">
                ₹ <b className="fs-5 text-black fw-semibold me-1">Monthly</b>
              </a>
              <input
                type="number"
                id=""
                className="input-text1 w-100"
                placeholder=" ₹ Approx price"
              />
            </div>
          </span>
          <span className="col-lg-4 col">
            <div className="d-flex align-items-center gap-3  form-design overflow-hidden">
              <i className="bi bi-geo-alt-fill text-primary ps-3"></i>
              <select
                className="form-select py-2 rounded-5 input-text"
                aria-label="Default select example"
              >
                <option selected>Property Type</option>
                <option value="PG">PG</option>
                <option value="Flat">Flat</option>
                <option value="Hostel">Hostel</option>
              </select>
            </div>
          </span>
        </div>
      </div>
      {/* <!-- place --> */}
      <div className=" bg-light px-2 ">
        <div className="row m-0 ">
          <div className="col-lg-6 col-md-1 text-side">
            <h2 className="large-text">
              Find <b className="text-danger">your</b> place!{" "}
            </h2>
            <p className="">
              <strong>YaariStay</strong> connects you to verified Owners for
              posting available rooms that you can't find anywhere else. Stop
              stressing and let us help you find a better place to live!{" "}
            </p>
            <span className="m-0">
              <p className="fs-4 fw-semibold text-success m-0">
                {" "}
                Facility in Apartments
              </p>
              <ul className="text-danger ul-list ">
                <li>
                  Full Furnished , Semi-Furnished ,No-furnished , AC ,Non-Ac.
                </li>
                <li>RO Distilled Water.</li>
                <li>Kitchen Area.</li>
                <li>Parking Area.</li>
                <li>Wi-fi.</li>
              </ul>
            </span>
          </div>
          <div className="col-lg-6 col-md-1  d-flex justify-content-center ">
            <img
              src="/assets/images/photo/roompageimg.avif"
              className="w-75 "
              alt=""
            />
          </div>
        </div>
      </div>

      {/* <!-- container --> */}
      <h2 className="fs-1 fw-bold  ps-4 pt-3">
        Property <small className="">Preview...</small>
      </h2>
      <div className="container-flu m-0 pt-1 pb-3 ">
        <div className=" row g-3">
          {data?.map((item, index) => {
            return (
              <div className="col-md-4">
                <div className="card">
               
                    <div className="card-header d-flex  align-items-center gap-1 ">
                      <div className="ownerimage-box">
                        <img
                          src="/assets/images/photo/defaultImage.avif"
                          className="ownerimage-box-image"
                          alt=""
                        />
                      </div>
                      <div className="d-flex flex-column m-0">
                        <div className="owner-detail-align ">
                          <h5 className="text-black text-decoration-none fs-5 fw-semibold  m-0">
                            {item?.ownerName}
                          </h5>
                          <span className="d-flex  gap-1 bubble">
                            <img
                              src="/assets/images/photo/safety.avif"
                              alt=""
                              className="id"
                            />
                            <img
                              src="/assets/images/photo/id.avif"
                              alt=""
                              className="id"
                            />

                            <div className="card-bubble-element rounded bg-white m-0">
                              <h6 className="border-bottom p-2 px-3  m-0 border-style border-dark fs-6 fw-semibold">
                                Yashu's verifications:
                              </h6>
                              <span className="idVerification">
                                <span className="d-flex justify-content-between gap-3 border-bottom  p-2 px-3  border-dark ">
                                  <img
                                    src="/assets/images/photo/safety.avif"
                                    alt=""
                                    className="id "
                                  />
                                  <p className="text-decoration-none fw-semibold fs-6 text-truncate text-black m-0">
                                    SAFETY SCREENING
                                  </p>
                                  <i className="bi bi-caret-down-fill"></i>
                                </span>
                                <div className="content">
                                  <p className="content-text px-2">
                                    This user cleared a national criminal check,
                                    sex offender registry, and global watchlist.
                                    To view the full list of offenses see our
                                    FAQ.{" "}
                                  </p>
                                </div>
                              </span>

                              <span className=" idVerification1  ">
                                <span className="d-flex justify-content-between gap-3 border-bottom border-top p-2 px-3 m-0 mb-0 border-dark border-dark">
                                  <img
                                    src="/assets/images/photo/id.avif"
                                    alt=""
                                    className="id"
                                  />
                                  <p className="text-decoration-none m-0 fw-semibold text-black">
                                    IDENTITY VERFIED
                                  </p>
                                  <i className="bi bi-caret-down-fill "></i>
                                </span>
                                <div className="content1">
                                  <p className="content-text px-2">
                                    This user successfully verified their
                                    government issued ID. Visit their profile
                                    for more details on which method they used
                                    to verify.
                                  </p>
                                </div>
                              </span>
                            </div>
                          </span>
                        </div>
                        <div className="box2 m-0">
                          <p id="" className="demo fs-6 m-0 fw-semibold "></p>
                        </div>
                      </div>
                    </div>
                  

                  <Link
                    to={`/ownerpropertydetails/${item.propertyId}`}
                    className="text-decoration-none text-black"
                  >
                    <span>
                      <div className="coresal ">
                        <div className="carousel slide" data-bs-ride="carousel">
                          <div className="carousel-inner">
                            <div className="carousel-item active">
                              <img
                                src={item?.images[0]}
                                className="d-block image1"
                                alt="..."
                              />
                            </div>
                            <div className="carousel-item">
                              <img
                                src={item?.images[1]}
                                className="d-block image1"
                                alt="..."
                              />
                            </div>
                            <div className="carousel-item">
                              <img
                                src={item?.images[2]}
                                className="d-block image1 "
                                alt="..."
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="card-text mt-3 px-3 ">
                        <div className="card-title m-0">
                          <h3 className="fs-5 fw-semibold">
                            ₹ {item?.price}{" "}
                            <i className="fs-6 fw-light text-warning">
                              /month.
                            </i>
                          </h3>
                        </div>
                        <div className="card-subtitle d-flex flex-column m-0">
                          <p className="d-flex align-items-center text-truncate overflow-hidden gap-1 m-0">
                            {item?.residentialPropertyType} Room{" "}
                            <b className="mb-0">.</b> {item?.roomSize}{" "}
                            <b className="mb-0">.</b> {item?.facilities}.
                          </p>
                          <p className="mb-1">
                            <b className="text-success">Inquery </b>:{" "}
                            <span className="text-danger"> Mon - Sun</span>.{" "}
                          </p>
                          <p className="mb-1">
                            <b className="">Status </b>:{" "}
                            <span className="text-primary fw-semibold">
                              {item?.propertyStatus}
                            </span>
                            .{" "}
                          </p>
                          <p className="fw-semibold mb-0">
                            {/* ,,{" "}
                              {item?.state} */}
                            Address:
                          </p>

                          <div className="d-flex gap-1 mb-0">
                            <p className=" text-wrap m-0 p-0">
                              {" "}
                              {item?.streetAddress} , {item?.city} ,
                              {item?.state}.
                            </p>
                          </div>

                          <div className="d-flex gap-1 ">
                            <p className="p-0 m-0">ZipCode :</p>
                            <p className="p-0 m-0 mb-2"> {item?.zipCode}. </p>
                          </div>
                        </div>
                      </div>
                    </span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
export default Rooms;
