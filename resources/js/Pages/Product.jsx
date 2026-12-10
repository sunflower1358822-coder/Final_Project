import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
//import BackendLayout from "../layouts/BackendLayout.jsx";
import { MOCK_PRODUCTS } from "./mockData";
import { toast } from "react-toastify";

const formatDate = (v) => (v ? new Date(v).toLocaleString() : "-");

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

function ProductToolbar({ search, setSearch, selectedStatus, setSelectedStatus }) {
  const STATUS_OPTIONS = [
    { value: "", label: "Status" },
    { value: "1", label: "Active" },
    { value: "0", label: "Deactive" },
  ];
  return (
    <div className="row justify-content-between">
      <div className="col-lg-4 col-md-6 col-12 mb-2 mb-lg-0">
        <form className="d-flex" role="search" onSubmit={(e)=>e.preventDefault()}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} className="form-control" type="search" placeholder="Search Products" aria-label="Search" />
        </form>
      </div>
      <div className="col-lg-2 col-md-4 col-12">
        <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="form-select">
          {STATUS_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      </div>
    </div>
  );
}

function ProductActions({ product }) {
  const handleDelete = () => toast.success("Product deleted successfully (mock)");
  return (
    <div className="dropdown">
      <a href="#!" className="text-reset" data-bs-toggle="dropdown" aria-expanded="false">
        <i className="feather-icon icon-more-vertical fs-5"></i>
      </a>
      <ul className="dropdown-menu">
        <li><a className="dropdown-item" href="#!" onClick={(e)=>{e.preventDefault(); handleDelete();}}><i className="bi bi-trash me-3"></i> Delete </a></li>
        <li><Link className="dropdown-item" to={`/dashboard/products/edit/${product.id}`}><i className="bi bi-pencil-square me-3"></i> Edit </Link></li>
      </ul>
    </div>
  );
}

function ProductTable({ products }) {
  return (
    <div className="card-body p-0">
      <div className="table-responsive">
        <table className="table table-centered table-hover text-nowrap table-borderless mb-0 table-with-checkbox">
          <thead className="bg-light">
            <tr>
              <th><div className="form-check"><input className="form-check-input" type="checkbox" value="" id="checkAll" /><label className="form-check-label" htmlFor="checkAll"></label></div></th>
              <th>Image</th>
              <th>Proudct Name</th>
              <th>Category</th>
              <th>Status</th>
              <th>Price</th>
              <th>Create at</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {(products || []).map((product) => {
              let img = ""; try { img = JSON.parse(product.image || "[]")[0] || ""; } catch {}
              return (
                <tr key={product.id}>
                  <td><div className="form-check"><input className="form-check-input" type="checkbox" value="" id={`p-${product.id}`} /><label className="form-check-label" htmlFor={`p-${product.id}`}></label></div></td>
                  <td><a href="#!" onClick={(e)=>e.preventDefault()}><img src={`/images/products/${img}`} alt="" className="icon-shape icon-md" /></a></td>
                  <td><Link to={`/product/${product.category?.slug}/${product.slug}`} className="text-reset">{product.name}</Link></td>
                  <td>{product.category?.name}</td>
                  <td>{product.status ? <span className="badge bg-light-primary text-dark-primary">Published</span> : null}</td>
                  <td>{product.price}</td>
                  <td>{formatDate(product.updated_at)}</td>
                  <td><ProductActions product={product} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Products() {
  const base = MOCK_PRODUCTS;
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const filtered = useMemo(() => {
    let items = base || [];
    if (search) items = items.filter((p) => (p.name||"").toLowerCase().includes(search.toLowerCase()) || (p.category?.name||"").toLowerCase().includes(search.toLowerCase()));
    if (selectedStatus !== "") items = items.filter((p) => String(p.status) === selectedStatus);
    return items;
  }, [base, search, selectedStatus]);
  const paginator = { data: filtered, from: filtered.length ? 1 : 0, to: filtered.length, total: filtered.length, links: [] };

  return (
  
      <main className="main-content-wrapper">
        <div className="container">
          <div className="row mb-8">
            <div className="col-md-12">
              <div className="d-md-flex justify-content-between align-items-center">
                <div>
                  <h2>Products</h2>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb mb-0">
                      <li className="breadcrumb-item"><Link to="/dashboard" className="text-inherit">Dashboard</Link></li>
                      <li className="breadcrumb-item active" aria-current="page">Products</li>
                    </ol>
                  </nav>
                </div>
                <div><Link to="/dashboard/products/add" className="btn main-theme">Add Product</Link></div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-12 col-12 mb-5">
              <div className="card h-100 card-lg">
                <div className="px-6 py-6">
                  <ProductToolbar search={search} setSearch={setSearch} selectedStatus={selectedStatus} setSelectedStatus={setSelectedStatus} />
                </div>
                <ProductTable products={filtered} />
                <Pagination paginator={paginator} />
              </div>
            </div>
          </div>
        </div>
      </main>
     );
}
