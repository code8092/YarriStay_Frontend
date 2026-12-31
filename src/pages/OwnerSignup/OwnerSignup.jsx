import { apiFetch } from "../../api";
import { API_URL } from "../../config";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
function OwnerSignup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    phoneNo: "",
    email: "",
    password: "",
  });

  const [formError, setFormError] = useState({
    name: "",
    gender: "",
    phoneNo: "",
    email: "",
    password: "",
  });

  async function handleSubmit(evt) {
    evt.preventDefault();

    try {
      const apiResponse = await apiFetch(`${API_URL}/Owner`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const apiData = await apiResponse.json();

      if (apiData.status == 201) {
        setFormError({
          name: "",
          gender: "",
          phoneNo: "",
          email: "",
          password: "",
        });
        navigate("/ownerlogin");
      } else {
        setFormError(apiData.errors);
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
        <div className="container d-flex justify-content-center p-5 customer-container">
          <div className="row   border rounded-3 bg-white form-container">
            <h1 className="text-center text-primary fw-bold fs-1 mb-0">
              <span className="text-danger">Owner </span> Sign{" "}
              <span className="text-danger">Up </span>
              here...
            </h1>
            <p className="text-center  fw-semibold fst-italic text-customer-login mb-0">
              Get access to your dashboard.
            </p>
            <form action="" onSubmit={handleSubmit}>
              <div className="mb-1  d-flex gap-3 form-group displayBlock">
                <span className=" w-50">
                  <label for="name" className="fs-6 fw-semibold">
                    Name:-
                  </label>
                  <input
                    type="text"
                    className="form-control mt-2"
                    name="name"
                    placeholder="Enter your name..."
                    id="name"
                    onChange={(evt) => {
                      setFormData({ ...formData, name: evt.target.value });
                    }}
                  />
                  {formError?.name ? (
                    <p className="text-danger">{formError?.name}</p>
                  ) : null}
                </span>
                <span className="w-50 ">
                  <label for="gender" className="fs-6 fw-semibold">
                    Gender:-
                  </label>
                  <br />
                  <span className=" d-flex mt-2  gap-3 marginTop  ">
                    <p>
                      <input
                        type="radio"
                        id="male"
                        name="gender"
                        value="Male"
                        onChange={(evt) => {
                          setFormData({
                            ...formData,
                            gender: evt.target.value,
                          });
                        }}
                      />
                      <label for="male">Male</label>
                    </p>
                    <p>
                      <input
                        type="radio"
                        id="female"
                        name="gender"
                        value="Female"
                        onChange={(evt) => {
                          setFormData({
                            ...formData,
                            gender: evt.target.value,
                          });
                        }}
                      />
                      <label for="female">Female</label>
                    </p>
                    <p>
                      <input
                        type="radio"
                        id="other"
                        name="gender"
                        value="Other"
                        onChange={(evt) => {
                          setFormData({
                            ...formData,
                            gender: evt.target.value,
                          });
                        }}
                      />
                      <label for="other">Other</label>
                    </p>
                  </span>
                  {formError?.gender ? (
                    <span className="text-danger mt-0">
                      {formError?.gender}
                    </span>
                  ) : null}
                </span>
                {/* error */}
              </div>

              <div className="mb-2 d-flex gap-3 displayBlock">
                <span className="w-50">
                  <label for="mobile" className="fs-6 fw-semibold">
                    Mobile Number:-
                  </label>
                  <input
                    type="tel"
                    className="form-control mt-2"
                    name="phoneNo"
                    placeholder="Enter 10 digit mobile number."
                    id="phoneNo"
                    onChange={(evt) => {
                      setFormData({ ...formData, phoneNo: evt.target.value });
                    }}
                  />
                  {formError?.phoneNo ? (
                    <p className="text-danger">{formError?.phoneNo}</p>
                  ) : null}
                </span>
                <span className="w-50 ">
                  <label for="email" className="fs-6 fw-semibold">
                    Email:-
                  </label>
                  <input
                    type="email"
                    className="form-control mt-2"
                    name="email"
                    placeholder="Enter your email..."
                    id="email"
                    onChange={(evt) => {
                      setFormData({ ...formData, email: evt.target.value });
                    }}
                  />
                  {formError?.email ? (
                    <p className="text-danger">{formError?.email}</p>
                  ) : null}
                </span>
              </div>
              <div className="mb-1 d-flex gap-3 displayBlock">
                <span className="w-100">
                  <label for="password" className="fs-6 fw-semibold">
                    Password:-
                  </label>
                  <input
                    type="password"
                    className="form-control mt-2"
                    name="password"
                    placeholder="Enter password..."
                    id="password"
                    onChange={(evt) => {
                      setFormData({ ...formData, password: evt.target.value });
                    }}
                  />
                  {formError?.password ? (
                    <p className="text-danger">{formError?.password}</p>
                  ) : null}
                </span>
              </div>
              <button
                type="submit"
                className="btn btn-primary fs-5 fw-semibold mt-3 w-100"
              >
                Continue
              </button>
              <p className="text-customer-term">
                Already have an account ?{" "}
                <Link to="/ownerlogin" className="text-danger fs-5 fw-semibold">
                  Login here.
                </Link>{" "}
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
export default OwnerSignup;
