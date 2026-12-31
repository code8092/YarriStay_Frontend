import { apiFetch } from "../../api";
import { API_URL } from "../../config";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Customerdashboard() {
  const [data, setData] = useState([]);
  // delete function
  // const [needReload, setNeedReload] = useState(false);

  async function handleFetcheData(id) {
    try {
      let customerToken = localStorage.getItem("customer_token");
      // let customerId = localStorage.getItem("id");
      // let ownerId = localStorage.getItem("owner_id");

      const apiResponse = await apiFetch(`${API_URL}/customer/${id}`, {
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
        console.log(apiData);
      }
    } catch (error) {
      console.error("Signup failed:", error);
    }
  }

  // useEffect(() => {
  //   handleFetcheData();
  // }, [needReload]);
  useEffect(() => {
    const id = localStorage.getItem("customer_id");
    console.log(id);
    if (id) {
      handleFetcheData(id);
    }
  });

 
  return (
    <>
      <div className="container-fluid customer-container ">
        <h1 className="text-success fw-bold">Customer Dashboard....</h1>

        <table className="table table-striped table-bordered">
          <thead className="border">
            <tr>
              <th>Name</th>
              <th>email</th>
              <th>Gender</th>
              <th>Mobile No</th>
              <th>Password</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr key={data.id}>
              <td>{data?.name}</td>
              <td>{data?.email}</td>
              <td>{data?.geneder}</td>
              <td>{data?.phoneNo}</td>
              <td>{data?.password}</td>
              <td className="d-flex gap-2">
              
                <a
                  href=""
                  className="btn btn-warning px-2 text-decoration-none"
                >
                  Update
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
export default Customerdashboard;
