function Admin() {
    return (
      <>
        <div className="container-fluid customer-container">
          <h1 className="text-danger fw-bold pt-2">Manage Details....</h1>
          <div className="d-flex gap-3">
            <div className="customer-box  border pe-5 ps-2 pt-2 pb-5 ms-2 rounded-1 ">
              <h4 className="mt-2">35+</h4>
              <h2 className="text-dark mt-3">Total Customers</h2>
            </div>
            <div className="owner-box  border pe-5 ps-2 pt-2 pb-5 ms-2 rounded-1">
              <h4 className="mt-2">35+</h4>
              <h2 className="text-dark mt-3">Total Owners</h2>
            </div>
          </div>
        </div>

        <div className="container-flui  m-0 p-0">
          <div className=" d-flex gap-4 m-0 p-0">
            <div className=" customerAll w-100 mt-3">
              <h2 className="fw-bold text-primary">All Customers....</h2>
              <table className="border border-1 table table-striped  table-responsive table-hover">
                <thead className="border">
                  <tr className="">
                    
                    <th className="border">ID</th>
                    <th className="border">Name</th>
                    <th className="border">Email</th>
                    <th className="border">Gender</th>
                    <th className="border">Password</th>
                    <th className="border">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="text-truncate">
                    <td className="border">1</td>
                    <td className="border">Yashu</td>
                    <td className="text-truncate   border p-2">
                      yashu@gmail.com
                    </td>
                    <td className="border">Male</td>
                    <td className="border ">jsjskkdh</td>
                    <td className="border">
                      {" "}
                      <a
                        href=""
                        className="text-nowrap btn btn-danger text-decoration-none"
                      >
                        Delete
                      </a>
                    </td>
                  </tr>

              
         
                </tbody>
              </table>
            </div>
            <div className=" ownerAll w-100 mt-3">
              <h2 className="fw-bold text-primary">All Owners....</h2>
              <table className="border border-1 table table-striped  table-responsive table-hover">
                <thead className="border">
                  <tr className="">
                    <th className="border">Name</th>
                    <th className="border">Email</th>

                    <th className="border">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="">
                    <td className="border text-nowrap">Yashu kumar yadav</td>
                    <td className="text-truncate text-overflow-hidden  border">
                      yashu@gmail.com
                    </td>

                    <td className="border">
                      <span className="d-flex flex-column gap-1">
                        <a
                          href=""
                          className="text-nowrap text-truncate btn btn-danger text-decoration-none"
                        >
                          Delete
                        </a>
                        <a
                          href="/adminviewproprty"
                          className="text-nowrap text-truncate btn btn-warning text-decoration-none"
                        >
                          Veiw Property
                        </a>
                      </span>
                    </td>
                  </tr>
                  <tr className="">
                    <td className="border text-nowrap">Yashu kumar yadav</td>
                    <td className="text-truncate text-overflow-hidden  border">
                      yashu@gmail.com
                    </td>

                    <td className="border">
                      <span className="d-flex flex-column gap-1">
                        <a
                          href=""
                          className="text-nowrap text-truncate btn btn-danger text-decoration-none"
                        >
                          Delete
                        </a>
                        <a
                          href="/adminviewproprty"
                          className="text-nowrap text-truncate btn btn-warning text-decoration-none"
                        >
                          Veiw Property
                        </a>
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </>
    );
}
export default Admin;
