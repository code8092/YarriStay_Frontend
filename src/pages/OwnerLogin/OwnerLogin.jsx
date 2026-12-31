import { apiFetch } from "../../api";
import { API_URL } from "../../config";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function OwnerLogin() {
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

      if (apiData.status == 200 && apiData.body.role !== "OWNER") {
        setFormError({ email: "This is not a owner account" });
      } else if (apiData.status == 200) {
        console.log(apiData);
        localStorage.setItem("owner_token", apiData?.body?.token);
        localStorage.setItem("owner_id", apiData?.body?.id);
        setFormError({
          email: "",
          password: "",
        });
        navigate("/ownerdashboard");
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
        className="div"
        style={{
          backgroundImage: "url(/assets/images/photo/backgroundForm.jpg)",
        }}
      >
        <div
          className="container d-flex justify-content-center p-5"
          style={{ marginTop: "60px" }}
        >
          <div className="row   border rounded-3 bg-white form-container">
            <h2 className="text-center text-primary fw-bold fs-1 ">
              <span className="text-danger">Owner</span> Log{" "}
              <span className="text-danger">In </span>here...
            </h2>
            <p className="text-center  fw-semibold fst-italic text-customer-login">
              Get access to your dashboard.
            </p>
            <form action="" onSubmit={handleSubmit}>
              <div className="mb-1 ">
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
                {formError.email ? (
                  <p className="text-danger">{formError.email}</p>
                ) : null}
              </div>
              <div className="mb-1">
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
                {formError.password ? (
                  <p className="text-danger">{formError.password}</p>
                ) : null}
              </div>
              <button type="submit" className="btn btn-primary mt-3 w-100">
                Continue
              </button>

              <p className="text-customer-term">
                Not have an account ?{" "}
                <Link
                  to="/ownersignup"
                  className="text-danger fs-5 fw-semibold"
                >
                  Sign Up here.
                </Link>{" "}
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
export default OwnerLogin;
