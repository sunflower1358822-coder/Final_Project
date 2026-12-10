import { Link } from "react-router-dom";
//import BackendLayout from "../layouts/BackendLayout.jsx";
import { MOCK_CUSTOMERS } from "./mockData";
import { toast } from "react-toastify";
const formatDate = (value) => {
  if (!value) return "-";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString();
};
function Pagination({ paginator }) {
  if (!paginator) return null;
  return (
    <div className="border-top d-md-flex justify-content-between align-items-center px-6 py-6">
      <span>Showing {paginator.from} to {paginator.to} of {paginator.total} entries</span>
      <nav className="mt-2 mt-md-0">
        <ul className="pagination mb-0">
          {(paginator.links && paginator.links.length ? paginator.links : [{ label: "1", active: true, url: "#" }]).map((link, i) => (
            <li key={i} className={"page-item" + (link.active ? " active" : "") + (!link.url ? " disabled" : "")}>
              <a className="page-link" href={link.url || "#"} dangerouslySetInnerHTML={{ __html: link.label }} onClick={(e)=>e.preventDefault()} />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
export default function Customers() {
  const customers = {
    data: MOCK_CUSTOMERS,
    from: MOCK_CUSTOMERS.length ? 1 : 0,
    to: MOCK_CUSTOMERS.length,
    total: MOCK_CUSTOMERS.length,
    links: [],
  };
  return (
    <BackendLayout>
      <main className="main-content-wrapper">
        <div className="container">
          <div className="row mb-8">
            <div className="col-md-12">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-4">
                <div>
                  <h2>Customers</h2>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb mb-0">
                      <li className="breadcrumb-item"><Link to="/dashboard" className="text-inherit">Dashboard</Link></li>
                      <li className="breadcrumb-item active" aria-current="page">Customers</li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-12 col-12 mb-5">
              <div className="card h-100 card-lg">
                <div className="p-6">
                  <div className="row justify-content-between">
                    <div className="col-md-4 col-12">
                      <form className="d-flex" role="search" onSubmit={(e)=>e.preventDefault()}>
                        <label htmlFor="searchCustomers" className="visually-hidden">Search Customers</label>
                        <input className="form-control" type="search" id="searchCustomers" placeholder="Search Customers" aria-label="Search" />
                      </form>
                    </div>
                  </div>
                </div>
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-centered table-hover table-borderless mb-0 table-with-checkbox text-nowrap">
                      <thead className="bg-light">
                        <tr>
                          <th><div className="form-check"><input className="form-check-input" type="checkbox" value="" id="checkAll" /><label className="form-check-label" htmlFor="checkAll"></label></div></th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Last Purchase Date</th>
                          <th>Phone</th>
                          <th>Spent</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {(customers.data || []).map((customer) => (
                          <tr key={customer.id}>
                            <td><div className="form-check"><input className="form-check-input" type="checkbox" value="" id={`c-${customer.id}`} /><label className="form-check-label" htmlFor={`c-${customer.id}`}></label></div></td>
                            <td>
                              <div className="d-flex align-items-center">
                                <img src={"/images/users/user_profile.svg"} alt="" className="avatar avatar-xs rounded-circle" />
                                <div className="ms-2"><a href="#!" className="text-inherit" onClick={(e)=>e.preventDefault()}>{customer.firstName + " " + customer.lastName}</a></div>
                              </div>
                            </td>
                            <td>{customer.email}</td>
                            <td>{customer.lastPurchase ? formatDate(customer.lastPurchase) : "-"}</td>
                            <td>{customer.phone}</td>
                            <td>{customer.invoices_sum_total ?? "-"}</td>
                            <td>
                              <div className="dropdown">
                                <a href="#!" className="text-reset" data-bs-toggle="dropdown" aria-expanded="false"><i className="feather-icon icon-more-vertical fs-5"></i></a>
                                <ul className="dropdown-menu">
                                  <li><a className="dropdown-item" href="#!" onClick={(e)=>{e.preventDefault(); toast.info("Delete (mock)");}}><i className="bi bi-trash me-3"></i> Delete </a></li>
                                  <li><a className="dropdown-item" href="#!" onClick={(e)=>{e.preventDefault(); toast.info("Edit (mock)");}}><i className="bi bi-pencil-square me-3"></i> Edit </a></li>
                                </ul>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <Pagination paginator={customers} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </BackendLayout>
  );
}
