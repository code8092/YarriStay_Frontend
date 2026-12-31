import { Link } from "react-router-dom";
function OwnerForm() {
  return (
    <>
      {/* <!-- form --> */}
      <div
        className="div"
        style={{
          backgroundImage: "url(/assets/images/photo/backgroundForm.jpg)",
        }}
      >
        <div className="container   ownerContainer  mt-5">
          <h1 className="text-center fs-2 fw-semibold heading-text">
            Residential Property Information
          </h1>
          <form action="">
            {/* <!-- User Type Section --> */}
            <div className="form-section translate  py-5">
              <h2 className="fs-3 fw-semibold heading-title">What You Are:</h2>
              <div className="user-type-options ">
                <label className="radio-container border border-primary p-2 px-3 rounded-3 ">
                  <input
                    type="radio"
                    name="userType"
                    value="Owner"
                    checked
                    id="ownerRadio"
                    className="form-radio"
                  />
                  <span className="radio-label heading-title">Owner</span>
                </label>
                <label className="radio-container border p-2 ms-2 rounded-3">
                  <Link
                    to="/signin"
                    className="text-decoration-none text-dark"
                  >
                    <span className="radio-label">Customer</span>
                  </Link>
                </label>
              </div>
            </div>

            {/* <!-- Contact Information Section --> */}
            <div className="form-section translate">
              <div className="form-group">
                <label for="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="enter your name..."
                  className="form-control"
                  required
                />
              </div>
              <div className="form-group ">
                <label for="mobile">Mobile Number:</label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  className="form-control"
                  placeholder="enter 10 digit mobile no..."
                  required
                />
              </div>
              <div className="form-group ">
                <label for="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="enter your email..."
                  required
                />
              </div>
            </div>

            {/* <!-- Property Details Section - Only visible for Owner --> */}
            <div className="form-section translate" id="propertyDetailsSection">
              <h2 className="fs-3 fw-semibold heading-title">
                Property Details
              </h2>
              <div className="form-group">
                <label for="propertyTypeDetail">Property Type:</label>
                <select
                  id="propertyTypeDetail"
                  name="propertyTypeDetail"
                  className="form-control"
                  required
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
                />
              </div>

              <div className="form-group">
                <label for="facility">Facility:</label>
                <input
                  type="text"
                  id="facility"
                  className="form-control"
                  placeholder="full furnished , Semi-Furnished ,No furnished  , AC , Non-Ac......"
                  name="facility"
                />
              </div>
              <div className="form-group">
                <label for="propertyStatus">Status:</label>
                <select
                  id="propertyStatus"
                  name="propertyStatus"
                  className="form-control"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="AVAILABLE">AVAILABLE</option>
                  <option value="UNAVAILABLE">UNAVAILABLE</option>
                </select>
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
                />
              </div>
            </div>

            {/* <!-- Images Section - Only visible for Owner --> */}
            <div className="form-section translate" id="imagesSection">
              <h2 className="fs-3 fw-semibold heading-title">IMAGES</h2>
              <div className="image-upload-container">
                <div className="image-upload">
                  <label for="image1">Image 1</label>
                  <input
                    type="file"
                    id="image1"
                    name="image1"
                    className="form-control"
                    accept="image/*"
                  />
                  <div className="preview" id="preview1"></div>
                </div>

                <div className="image-upload">
                  <label for="image2">Image 2</label>
                  <input
                    type="file"
                    id="image2"
                    name="image2"
                    className="form-control"
                    accept="image/*"
                  />
                  <div className="preview" id="preview2"></div>
                </div>

                <div className="image-upload">
                  <label for="image3">Image 3</label>
                  <input
                    type="file"
                    id="image3"
                    name="image3"
                    className="form-control"
                    accept="image/*"
                  />
                  <div className="preview" id="preview3"></div>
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
export default OwnerForm;
