import { apiFetch } from "../../api";
import { API_URL } from "../../config";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function UpdateDetail() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    images: [],
    facilities: [],
    location: {},
  });
  const [needReload, setNeedReload] = useState(false);

  async function handleFetcheData(id) {
    try {
      let ownerToken = localStorage.getItem("owner_token");
      // let ownerId = localStorage.getItem("owner_id");

      const apiResponse = await apiFetch(
        `${API_URL}/properties/${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${ownerToken}`,
          },
        }
      );
      const apiData = await apiResponse.json();

      if (apiData.status == 200) {
        console.log(apiData.body);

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

  async function handleUpdateData(evt, id) {
    evt.preventDefault();
    try {
      let ownerToken = localStorage.getItem("owner_token");
      // let ownerId = localStorage.getItem("owner_id");

      const apiResponse = await apiFetch(
        `${API_URL}/properties/update/${id}`,
        {
          method: "PUT",
          body: JSON.stringify(formData),
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${ownerToken}`,
          },
        }
      );
      const apiData = await apiResponse.json();

      if (apiData.status == 200) {
        // setFormData(apiData.body);
        alert("Updated");
      } else {
        //
      }
    } catch (error) {
      console.error("Signup failed:", error);
    }
  }

  return (
    <>
      <div
        className="div"
        style={{
          backgroundImage: "url(/assets/images/photo/backgroundForm.jpg)",
        }}
      >
        {/* <!-- form --> */}
        <div className="container   ownerContainer mt-0">
          <h1 className="text-center fs-2 fw-semibold headingUpdate">
            Update Details
          </h1>
          <form
            action=""
            onSubmit={(evt) => {
              handleUpdateData(evt, id);
            }}
          >
            {/* <!-- Property Details Section - Only visible for Owner --> */}
            <div className="form-section translate" id="propertyDetailsSection">
              <h2 className="fs-3 fw-semibold headingText">Property Details</h2>
              <div className="form-group">
                <label for="propertyTypeDetail">Property Type:</label>
                <select
                  id="propertyTypeDetail"
                  name="propertyTypeDetail"
                  className="form-control"
                  required
                  value={formData?.residentialPropertyType}
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      residentialPropertyType: evt.target.value,
                    });
                  }}
                >
                  <option value="">Select Type</option>
                  <option value="FLAT">FLAT</option>
                  <option value="PG">PG</option>
                  <option value="HOSTEL">HOSTEL</option>
                </select>
              </div>

              <div className="form-group">
                <label for="roomSize">Room Size:</label>
                <input
                  type="text"
                  id="roomSize"
                  className="form-control"
                  placeholder="1BHK , 2BHK ,3BHK "
                  name="roomSize"
                  value={formData?.roomSize}
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      roomSize: evt.target.value,
                    });
                  }}
                />
              </div>

              <div className="form-group">
                <label for="price">Price:</label>
                <input
                  type="number"
                  id="price"
                  className="form-control"
                  placeholder="1 to ......."
                  name="price"
                  value={formData?.price}
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      price: evt.target.value,
                    });
                  }}
                />
              </div>

              <div className="form-group">
                <label for="facilities">facility:</label>
                <input
                  type="text"
                  id="facilities"
                  className="form-control"
                  placeholder="full furnished , Semi-Furnished ,No furnished  , AC , Non-Ac......"
                  name="facilities"
                  value={formData?.facilities[0]}
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      facilities: [evt.target.value],
                    });
                  }}
                />
              </div>
              <div className="form-group">
                <label for="propertyStatus">Status:</label>
                <select
                  id="propertyStatus"
                  name="propertyStatus"
                  className="form-control"
                  required
                  value={formData?.propertyStatus}
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      status: evt.target.value,
                    });
                  }}
                >
                  <option value="">Select Type</option>
                  <option value="AVAILABLE">AVAILABLE</option>
                  <option value="UNAVAILABLE">UNAVAILABLE</option>
                </select>
              </div>
            </div>

            {/* <!-- Location Section - Only visible for Owner --> */}
            <div className="form-section translate" id="locationSection">
              <h2 className="fs-3 fw-semibold headingText">LOCATION</h2>
              <div className="form-group">
                <label for="state">State:</label>
                <input
                  type="text"
                  id="state"
                  className="form-control"
                  name="state"
                  placeholder="enter your state..."
                  required
                  value={formData?.state}
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      state: evt.target.value,
                    });
                  }}
                />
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
                  value={formData?.city}
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      city: evt.target.value,
                    });
                  }}
                />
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
                  value={formData?.zipCode}
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      zipCode: evt.target.value,
                    });
                  }}
                />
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
                  value={formData?.streetAddress}
                  onChange={(evt) => {
                    setFormData({
                      ...formData,
                      streetAddress: evt.target.value,
                    });
                  }}
                />
              </div>
            </div>

            {/* <!-- Images Section - Only visible for Owner --> */}
            <div className="form-section translate" id="imagesSection">
              <h2 className="fs-3 fw-semibold headingText">IMAGES</h2>
              <div className="image-upload-container">
                <div className="image-upload">
                  <label for="image1">Image 1</label>
                  <input
                    type="url"
                    id="image1"
                    name="image1"
                    className="form-control"
                    value={formData?.images[0]}
                  />
                </div>

                <div className="image-upload">
                  <label for="image2">Image 2</label>
                  <input
                    type="url"
                    id="image2"
                    name="image2"
                    className="form-control"
                    value={formData?.images[1]}
                  />
                </div>

                <div className="image-upload">
                  <label for="image3">Image 3</label>
                  <input
                    type="url"
                    id="image3"
                    name="image3"
                    className="form-control"
                    value={formData?.images[2]}
                  />
                </div>
              </div>
            </div>
            <div className="form-buttons d-flex gap-2 justify-content-between">
              <button type="submit" className="btn btn-success fs-5  py-2 w-50">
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
export default UpdateDetail;
