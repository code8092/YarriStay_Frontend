import { apiFetch } from "../../api";
import { API_URL } from "../../config";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
function OwnerPropertyDetails() {
  const [formData, setFormData] = useState({
    images: [],
    facilities: [],
  });
  const { id } = useParams();
  async function handleFetcheData(id) {
    try {
      let customerToken = localStorage.getItem("customer_token");
      // let customerId = localStorage.getItem("customer_id");

      const apiResponse = await apiFetch(
        `${API_URL}/properties/${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${customerToken}`,
          },
        }
      );
      const apiData = await apiResponse.json();
      console.log(apiData);
      if (apiData.status == 200) {
        setFormData(apiData.body);
      } else {
        //
      }
    } catch (error) {
      console.error("Signup failed:", error);
    }
  }

  useEffect(() => {
    if (id) handleFetcheData(id);
  }, [id]);

  console.log(formData);

  return (
    <>
      {/* <!-- property image --> */}
      <div className="container-fluid pt-3">
        <div className="row pt-5 d-flex gap-0 g-1">
          <div className="col-lg-7 ">
            <img src={formData?.images[0]} className="propertyImage" alt="" />
          </div>
          <div className="col-lg-5 ">
            <span className="d-flex flex-column imageProperty gap-2">
              <img
                src={formData?.images[1]}
                className="propertyImage2"
                alt=""
              />
              <img
                src={formData?.images[2]}
                className="propertyImage2"
                alt=""
              />
            </span>
          </div>
        </div>
      </div>

      {/* <!-- propertyDetails --> */}
      <div className="container mt-3 m-0">
        <div className="row p-5 pt-3 propertyDeatil">
          <div className="col-lg-8">
            <h2 className="fs-2 fw-semibold border-bottom text-wrap">
              {formData?.streetAddress} , {formData?.city} , {formData?.state} ,{" "}
              {formData?.zipCode}.
            </h2>
            <span className="d-flex align-items-center  mt-3">
              <h3 className="text-muted fs-5 fw-bold">RENT :-</h3>
              <h5 className="fw-semibold ms-1">
                {" "}
                ₹ {formData?.price}  /-{" "}
                <small className="fs-6 text-warning"> month</small>
              </h5>
            </span>
            <span className="d-flex align-items-center ">
              <h3 className="text-muted fs-5 fw-bold text-uppercase">
                STATUS :-
              </h3>
              <h6 className="fw-semibold ms-1"> {formData?.propertyStatus}</h6>
            </span>

            <span className="d-flex align-items-center ">
              <h3 className="text-muted fs-5 fw-bold">TYPE :-</h3>
              <h6 className="fw-semibold ms-1">
                {" "}
                {formData?.residentialPropertyType}
              </h6>
            </span>
            <span className="d-flex align-items-center ">
              <h3 className="text-muted fs-5 fw-bold">FACILITY :-</h3>
              <h6 className="fw-semibold ms-1"> {formData?.facilities}</h6>
            </span>

            <span className="d-flex align-items-center ">
              <h3 className="text-muted fs-5 fw-bold">SIZE :-</h3>
              <h6 className="fw-semibold ms-1">{formData?.roomSize}</h6>
            </span>
            <span className="d-flex align-items-center ">
              <h3 className="text-muted fs-6 fw-bold text-uppercase">
                Inquery :-
              </h3>
              <h6 className="fw-semibold ms-1 text-danger"> Mon - Sun. </h6>
            </span>
            <span className="d-flex align-items-center ">
              <h3 className="text-muted fs-5 fw-bold">MOBILE :-</h3>
              <h6 className="fw-semibold ms-1">
                <a href={`tel:${formData?.ownerPhone}`} className="text-danger">
                  {formData?.ownerPhone}
                </a>
              </h6>
            </span>
            <div className="card mt-2  bg-white">
              <div className="card-header">
                <h4 className="fw-semibold text-muted">CONTACT OWNER</h4>
              </div>
              <div className="card-body">
                <span className="d-flex justify-content-center ContactBox  gap-5 mt-2">
                  <span className="d-flex align-items-center border-0 py-2 px-4 rounded-5   gap-3 colorEffectEmail">
                    <i className="bi bi-envelope text-danger fs-2 fw-semibold"></i>
                    <a
                      href={`mailto:${formData?.ownerEmail}`}
                      className="text-decoration-none text-black fs-4 fw-semibold"
                    >
                      {formData?.ownerEmail}
                    </a>
                  </span>
                  <span className="d-flex align-items-center border-0  py-2 px-4 rounded-5  gap-3 colorEffectWatsapp ">
                    <i className="bi bi-whatsapp text-black fs-2 fw-semibold"></i>
                    <a
                      href={`https://wa.me/${formData?.ownerPhone}`}
                      className="text-decoration-none text-black fs-4 fw-semibold"
                    >
                      {formData?.ownerPhone}
                    </a>
                  </span>
                </span>
                <span className="d-flex justify-content-center border-0  py-2 px-4 rounded-3 colorEffectNumber">
                  <a
                    href={`tel:${formData?.ownerPhone}`}
                    className="text-decoration-none   text-black fs-4 fw-semibold "
                  >
                    Start a chat
                  </a>
                </span>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card">
              <div className="card-header">
                <h4 className="fw-semibold text-muted">POSTED BY</h4>
              </div>
              <div className="card-body">
                <div className=" d-flex align-items-center gap-1 ">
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
                        {formData?.ownerName}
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

                        <div className="card-bubble-element rounded bg-white border m-0">
                          <h6 className="border-bottom p-2 px-3  m-0 border-style border-dark fs-6 fw-semibold">
                            Yashu's verifications:
                          </h6>
                          <span className="idVerification ">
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
                                This user cleared a national criminal check, sex
                                offender registry, and global watchlist. To view
                                the full list of offenses see our FAQ.{" "}
                              </p>
                            </div>
                          </span>

                          <span className=" idVerification1  ">
                            <span className="d-flex justify-content-between gap-3   p-2 px-3 m-0 mb-0 border-dark border-dark">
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
                                This user successfully verified their government
                                issued ID. Visit their profile for more details
                                on which method they used to verify.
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default OwnerPropertyDetails;
