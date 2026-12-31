import { apiFetch } from "../../api";
import { API_URL } from "../../config";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
function AddProperty() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    // ownerId: "",
    residentialPropertyType: "",
    state: "",
    city: "",
    zipCode: "",
    streetAddress: "",
    images: [],
    roomSize: "",
    price: "",
    facilities: [],
    status: "",
  });

  const [formError, setFormError] = useState({
    // ownerId: "",
    residentialPropertyType: "",
    state: "",
    city: "",
    zipCode: "",
    streetAddress: "",
    images: [],
    roomSize: "",
    price: "",
    facilities: [],
    status: "",
  });

  async function handleSubmit(evt) {
    evt.preventDefault();

    try {
      let ownerToken = localStorage.getItem("owner_token");
      let ownerId = localStorage.getItem("owner_id");

      const apiResponse = await apiFetch(`${API_URL}/Owner/${ownerId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${ownerToken}`,
        },
        body: JSON.stringify({
          ...formData,
          ownerId: Number(ownerId),
          images: [formData.images1, formData.images2, formData.images3],
        }),
      });
      const apiData = await apiResponse.json();

      if (apiData.status == 200) {
        setFormError({
          // ownerId: "",
          residentialPropertyType: "",
          state: "",
          city: "",
          zipCode: "",
          streetAddress: "",
          images: [],
          roomSize: "",
          price: "",
          facilities: [],
          status: "",
        });
        navigate("/ownerdashboard");
      } else {
        setFormError(apiData.errors);
      }
    } catch (error) {
      console.error("Signup failed:", error);
    }
  }
  return (
    <>
      {/* <!-- form --> */}
      <div
        className="div"
        style={{
          backgroundImage: "url(/assets/images/photo/backgroundForm.jpg)",
        }}
      >
        <div className="container   ownerContainer mt-0 ">
          <h1 className="text-center fs-2 fw-semibold heading-text">
            Add Property Details
          </h1>
          <form action="" onSubmit={handleSubmit}>
            {/* <!-- Property Details Section - Only visible for Owner --> */}
            <div className="form-section translate" id="propertyDetailsSection">
              <h2 className="fs-3 fw-semibold heading-title">
                Property Details
              </h2>
              <div className="form-group">
                <label for="residentialPropertyType">Property Type:</label>
                <select
                  id="residentialPropertyType"
                  name="residentialPropertyType"
                  className="form-control"
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      residentialPropertyType: evt.target.value,
                    });
                  }}
                >
                  <option value="">Select Type</option>
                  <option
                    value="FLAT"
                    name="residentialPropertyType"
                    onChange={(evt) => {
                      setFormData({
                        ...formData,
                        residentialPropertyType: evt.target.value,
                      });
                    }}
                  >
                    FLAT
                  </option>
                  <option
                    value="PG"
                    name="residentialPropertyType"
                    onChange={(evt) => {
                      setFormData({
                        ...formData,
                        residentialPropertyType: evt.target.value,
                      });
                    }}
                  >
                    PG
                  </option>
                  <option
                    value="HOSTEL"
                    name="residentialPropertyType"
                    onChange={(evt) => {
                      setFormData({
                        ...formData,
                        residentialPropertyType: evt.target.value,
                      });
                    }}
                  >
                    HOSTEL
                  </option>
                </select>
                {formError?.residentialPropertyType ? (
                  <span className="text-danger mt-0">
                    {formError?.residentialPropertyType}
                  </span>
                ) : null}
              </div>

              <div className="form-group">
                <label for="roomSize">Room Size:</label>
                <input
                  type="text"
                  id="roomSize"
                  className="form-control"
                  placeholder="1BHK , 2BHK ,3BHK "
                  name="roomSize"
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      roomSize: evt.target.value,
                    });
                  }}
                />
                {formError?.roomSize ? (
                  <p className="text-danger">{formError?.roomSize}</p>
                ) : null}
              </div>

              <div className="form-group">
                <label for="price">Price:</label>
                <input
                  type="number"
                  id="price"
                  className="form-control"
                  placeholder="1 to ......."
                  name="price"
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      price: evt.target.value,
                    });
                  }}
                />
                {formError?.price ? (
                  <p className="text-danger">{formError?.price}</p>
                ) : null}
              </div>

              <div className="form-group">
                <label for="facilities">Facility:</label>
                <input
                  type="text"
                  id="facilities"
                  className="form-control"
                  placeholder="full furnished , Semi-Furnished ,No furnished  , AC , Non-Ac......"
                  name="facilities"
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      facilities: [evt.target.value],
                    });
                  }}
                />
                {formError?.facilities ? (
                  <p className="text-danger">{formError?.facilities}</p>
                ) : null}
              </div>
              <div className="form-group">
                <label for="status">Status:</label>
                <select
                  id="status"
                  name="status"
                  className="form-control"
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      status: evt.target.value,
                    });
                  }}
                  required
                >
                  <option value="">Select Type</option>
                  <option
                    value="AVAILABLE"
                    name="status"
                    onChange={(evt) => {
                      setFormData({
                        ...formData,
                        status: evt.target.value,
                      });
                    }}
                  >
                    AVAILABLE
                  </option>
                  <option
                    value="UNAVAILABLE"
                    name="status"
                    onChange={(evt) => {
                      setFormData({
                        ...formData,
                        status: evt.target.value,
                      });
                    }}
                  >
                    UNAVAILABLE
                  </option>
                </select>
                {formError?.status ? (
                  <p className="text-danger">{formError?.status}</p>
                ) : null}
              </div>
            </div>

            {/* <!-- Location Section - Only visible for Owner --> */}
            <div className="form-section translate" id="locationSection">
              <h2 className="fs-3 fw-semibold heading-title">LOCATION</h2>
              <div className="form-group">
                <label for="state">State:</label>
                <input
                  type="text"
                  id="state"
                  className="form-control"
                  name="state"
                  placeholder="enter your state..."
                  required
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      state: evt.target.value,
                    });
                  }}
                />
                {formError?.state ? (
                  <p className="text-danger">{formError?.state}</p>
                ) : null}
              </div>

              <div className="form-group">
                <label for="city">City:</label>
                <input
                  type="text"
                  id="city"
                  className="form-control"
                  placeholder="enter your city..."
                  name="city"
                  required
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      city: evt.target.value,
                    });
                  }}
                />
                {formError?.city ? (
                  <p className="text-danger">{formError?.city}</p>
                ) : null}
              </div>

              <div className="form-group">
                <label for="zipCode">ZIP Code:</label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  className="form-control"
                  placeholder="enter your zipCode..."
                  required
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      zipCode: evt.target.value,
                    });
                  }}
                />
                {formError?.zipCode ? (
                  <p className="text-danger">{formError?.zipCode}</p>
                ) : null}
              </div>

              <div className="form-group">
                <label for="streetAddress">Street Address:</label>
                <input
                  type="text"
                  id="streetAddress"
                  name="streetAddress"
                  className="form-control"
                  placeholder="enter your street Address..."
                  required
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      streetAddress: evt.target.value,
                    });
                  }}
                />
                {formError?.streetAddress ? (
                  <p className="text-danger">{formError?.streetAddress}</p>
                ) : null}
              </div>
            </div>

            {/* <!-- Images Section - Only visible for Owner --> */}
            <div className="form-section translate" id="imagesSection">
              <h2 className="fs-3 fw-semibold heading-title">IMAGES</h2>
              <div className="image-upload-container">
                <div className="image-upload">
                  <label for="images1">Property Image 1</label>
                  <input
                    type="url"
                    id="images1"
                    name="images1"
                    className="form-control"
                    placeholder="enter image url..."
                    onChange={(evt) => {
                      setFormData({
                        ...formData,
                        images1: evt.target.value,
                      });
                    }}
                  />
                  {formError?.images1 ? (
                    <span className="text-danger ">{formError?.images1}</span>
                  ) : null}
                </div>

                <div className="image-upload">
                  <label for="images2">Property Image 2</label>
                  <input
                    type="url"
                    id="images2"
                    name="images2"
                    className="form-control"
                    placeholder="enter image url..."
                    onChange={(evt) => {
                      setFormData({
                        ...formData,
                        images2: evt.target.value,
                      });
                    }}
                  />
                  {formError?.images2 ? (
                    <span className="text-danger ">{formError?.images2}</span>
                  ) : null}
                </div>

                <div className="image-upload">
                  <label for="images3">Property Image 3</label>
                  <input
                    type="url"
                    id="images3"
                    name="images3"
                    className="form-control"
                    placeholder="enter image url..."
                    onChange={(evt) => {
                      setFormData({
                        ...formData,
                        images3: evt.target.value,
                      });
                    }}
                  />
                  {formError?.images3 ? (
                    <span className="text-danger ">{formError?.images3}</span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="form-buttons d-flex gap-2 justify-content-between">
              <button type="submit" className="btn btn-success  px-4 py-2 w-50">
                Submit
              </button>
              <button type="reset" className="btn btn-danger px-4 py-2 w-50">
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default AddProperty;
