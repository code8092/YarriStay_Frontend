import { apiFetch } from "../../api";
import { API_URL } from "../../config";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Adminlogin() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
      email: "",
      password: "",
    });

    const [formError, setFormError] = useState({
      email: "",
      password: "",
    });

    async function handleSubmit(evt) {
      evt.preventDefault();

      try {
        const apiResponse = await apiFetch(`${API_URL}/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });
        const apiData = await apiResponse.json();

        if (apiData.status == 200) {
          localStorage.setItem("admin_token", apiData?.body?.token);
          setFormError({
            email: "",
            password: "",
          });
          navigate("/admin");
        } else {
          setFormError(apiData.errors);
        }
      } catch (error) {
        console.error("Login failed:", error);
      }
    }
  
  return (
    <>
      <div
        className="container-fluid customer-container backgroundsize"
        style={{
          backgroundImage: "url(/assets/images/photo/adminBackground.avif)",
        }}
      >
        <div className="loginform">
          <div className=" border border-1  px-4 py-2 rounded bg-white loginformdesign">
            <form action="" onSubmit={handleSubmit}>
              <h2 className="fw-bold text-primary mb-4 pt-4 text-decoration-underline text-center">
                {" "}
                Admin Login
              </h2>
              <span className="d-flex">
                <span className="mt-4">
                  <span className="fw-semibold ">
                    <label for="email">Email :</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter Email..."
                      className="form-control"
                      onChange={(evt) => {
                        setFormData({ ...formData, email: evt.target.value });
                      }}
                    />
                    {formError.email ? (
                      <p className="text-danger">{formError.email}</p>
                    ) : null}
                  </span>
                  <span className="fw-semibold my-3">
                    <label for="password">Password :</label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      placeholder="Enter password..."
                      className="form-control "
                      onChange={(evt) => {
                        setFormData({
                          ...formData,
                          password: evt.target.value,
                        });
                      }}
                    />
                    {formError.password ? (
                      <p className="text-danger">{formError.password}</p>
                    ) : null}
                  </span>
                  <button
                    type="submit"
                    className="form-control mt-3 btn btn-primary rounded-4"
                  >
                    Continue
                  </button>
                </span>
                <span className="">
                  <img
                    src="/assets/images/photo/adminlogin.svg"
                    className="w-100"
                    alt=""
                  />
                </span>
              </span>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
export default Adminlogin;
