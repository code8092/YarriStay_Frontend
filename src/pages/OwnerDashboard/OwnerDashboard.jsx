import { apiFetch } from "../../api";
import { API_URL } from "../../config";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function OwnerDashboard() {
  const [data, setData] = useState([]);
  // delete function
  const [needReload, setNeedReload] = useState(false);

  async function handleFetcheData() {
    try {
      let ownerToken = localStorage.getItem("owner_token");
      // let ownerId = localStorage.getItem("owner_id");

      const apiResponse = await apiFetch(`${API_URL}/Owner/${localStorage.getItem("owner_id")}/properties`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ownerToken}`,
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

  useEffect(() => {
    handleFetcheData();
  }, [needReload]);

  async function handleDeleteData(id) {
    try {
      let ownerToken = localStorage.getItem("owner_token");
      // let ownerId = localStorage.getItem("owner_id");

      const apiResponse = await apiFetch(
        `${API_URL}/Owner/${localStorage.getItem("owner_id")}/properties/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${ownerToken}`,
          },
        }
      );
      const apiData = await apiResponse.json();
      console.log(apiData);
      if (apiData.status == 200) {
        alert("Deleted");
        setNeedReload(!needReload);
      } else {
        //
      }
    } catch (error) {
      console.error("Signup failed:", error);
    }
  }

  return (
    <>
      <div className="container-area customer-container ">
        <div className="row m-0 p-2  pt-4">
          <div className="col-lg-3 col-sm-12 col-md-12 p-2 m-0 ">
            <div className="border   rounded-3 text-wrap">
              <ul className="list-group text-center">
                <li
                  className="list-group-item active list-group-item-action "
                  aria-current="true"
                >
                  {" "}
                  Your Property{" "}
                </li>
                <li className="list-group-item list-group-item-action ">
                  <a
                    href=""
                    className="text-decoration-none text-dark fs-5 "
                    id="proprtyPG"
                  >
                    PG
                  </a>
                </li>
                <li className="list-group-item list-group-item-action ">
                  <a
                    href=""
                    className="text-decoration-none text-dark fs-5 "
                    id="propertyFlat"
                  >
                    Flat
                  </a>
                </li>
                <li className="list-group-item list-group-item-action ">
                  <a
                    href=""
                    className="text-decoration-none text-dark fs-5 "
                    id="propertyHostel"
                  >
                    Hostel
                  </a>
                </li>
              </ul>
            </div>
            <ul className="list-group mt-3">
              <li
                className="list-group-item active list-group-item-action text-center"
                aria-current="true"
              >
                Update Owner Details
              </li>
              <li className="list-group-item list-group-item-action ">
                <Link
                  to={`/updateownerdetail/`}
                  className=" btn border w-100 fs-5 fw-semibold text-dark upadteDetails"
                >
                  Update Owner
                </Link>
              </li>
            </ul>
            <ul className="list-group mt-3">
              <li
                className="list-group-item active list-group-item-action text-center"
                aria-current="true"
              >
                Add New Property
              </li>
              <li className="list-group-item list-group-item-action ">
                <Link
                  to="/addproperty"
                  className=" btn border w-100 fs-5 fw-semibold text-dark addproperty"
                >
                  Add Property
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-lg-9  p-2 m-0 ">
            <h2 className="fs-2 fw-bold text-danger">Manage Property..</h2>
            {data?.map((item, index) => {
              return (
                <div
                  className=" border displayBlock  d-flex gap-4 rounded-3 p-3 mb-3 box-shadow"
                  id="PG"
                >
                  <div className="border col-lg-4 carouselBoxSize">
                    <div className="carousel slide" data-bs-ride="carousel">
                      <div className="carousel-inner">
                        <div className="carousel-item active">
                          <img
                            src={item?.images[0]}
                            className="d-block img-scroll"
                            alt="..."
                          />
                        </div>
                        <div className="carousel-item">
                          <img
                            src={item?.images[1]}
                            className="d-block img-scroll"
                            alt="..."
                          />
                        </div>
                        <div className="carousel-item">
                          <img
                            src={item?.images[3]}
                            className="d-block img-scroll"
                            alt="..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-8 ">
                    <h3 className="text-decoration-underline text-success fs-4 fw-semibold">
                      Property Details
                    </h3>
                    <span className="d-flex gap-5 mb-2">
                      <span className="d-flex flex-column gap-1">
                        <p className="m-0 text-nowrap">Property Type </p>
                        <p className="m-0">Location </p>
                        <p className="m-0">Price </p>
                        <p className="m-0">Room Size </p>
                        <p className="m-0">Facility </p>
                        <p className="m-0">Status </p>
                        <p className="m-0">Zipcode </p>
                      </span>
                      <span className="d-flex flex-column gap-1  ">
                        <p className="m-0 ">{item.residentialPropertyType}</p>
                        <p className="m-0 text-truncate text-nowrap">
                          {item?.city}
                        </p>
                        <p className="m-0"> {item.price}/-</p>
                        <p className="m-0"> {item.roomSize}</p>
                        <p className="m-0 text-truncate textOverflow">
                          {item.facilities}
                        </p>
                        <p className="m-0">{item.propertyStatus} </p>
                        <p className="m-0">{item?.zipCode} </p>
                      </span>
                    </span>
                    <span className=" gap-1 align-items-center">
                      <Link
                        to={`/updatedetail/${item.propertyId}`}
                        className=" btn btn-warning "
                      >
                        Update Details
                      </Link>
                    </span>
                    <button
                      type="button"
                      className=" btn btn-danger ms-1"
                      onClick={() => {
                        handleDeleteData(item?.propertyId);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
export default OwnerDashboard;
