import { Link,router, usePage } from "@inertiajs/react";
import BackendLayout from "../Backend/Layout/BackendLayout.jsx";
import { MOCK_CATEGORIES } from "../mockData.js";
import { toast } from "react-toastify";
import {useMemo, useState} from "react";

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

function CategoryToolbar({ search, setSearch, selectedStatus, setSelectedStatus }) {
  const STATUS_OPTIONS = [
    { value: "", label: "All Status" },
    { value: "1", label: "Active" },
    { value: "0", label: "Deactive" },
  ];
  return (
    <div className="row justify-content-between">
      <div className="mb-2 col-lg-4 col-md-6 col-12 mb-md-0">
        <form className="d-flex" role="search" onSubmit={(e)=>e.preventDefault()}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} className="form-control" type="search" placeholder="Search Category" aria-label="Search" />
        </form>
      </div>
      <div className="col-xl-2 col-md-4 col-12">
        <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="form-select">
          {STATUS_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      </div>
    </div>
  );
}

function CategoryActions({ category }) {
  const handleDelete = (id) => {
    if(confirm("Are you sure you want to delete this category")){
      router.delete(`/admin/deletecategory/${id}`,{
        onSuccess: () =>{
          toast.success("Category deleted sucessfully");
        },
        onError: () =>{
          toast.error("Failed to delte category");
        }
      });
    }
  };
  return (
    <div className="dropdown">
      <a href="#!" className="text-reset" data-bs-toggle="dropdown" aria-expanded="false">
        <i className="bi bi-three-dots-vertical fs-5"></i>
      </a>
      <ul className="dropdown-menu">
        <li><button type="button" className="dropdown-item text-danger" onClick={
          (e)=>{e.preventDefault();  handleDelete(category.id);}
        }>
          <i className="bi bi-trash me-3"></i> Delete
          </button></li>
        <li><Link className="dropdown-item" href={`/admin/editcategory/${category.id}`}><i className="bi bi-pencil-square me-3"></i> Edit </Link></li>
      </ul>
    </div>
  );
}

export default function Categories() {

  const{categories} = usePage().props;
  const base = categories || [];
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const filtered = useMemo(() => {
    let items = base || [];
    if (search) items = items.filter((c) => (c.name||"").toLowerCase().includes(search.toLowerCase()));
    if (selectedStatus !== "") items = items.filter((c) => String(c.status) === selectedStatus);
    return items;
  }, [base, search, selectedStatus]);
  const paginator = { data: filtered, from: filtered.length ? 1 : 0, to: filtered.length, total: filtered.length, links: [] };

  return (
    <BackendLayout>
      <main className="main-content-wrapper">
        <div className="container">
          <div className="mb-8 row">
            <div className="col-md-12">
              <div className="gap-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center">
                <div>
                  <h2>Categories</h2>
                  <nav aria-label="breadcrumb">
                    <ol className="mb-0 breadcrumb">
                      <li className="breadcrumb-item"><Link href="/dashboard" className="text-inherit">Dashboard</Link></li>
                      <li className="breadcrumb-item active" aria-current="page">Categories</li>
                    </ol>
                  </nav>
                </div>
                <div><Link href="/dashboard/categories/add" className="btn main-theme">Add New Category</Link></div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="mb-5 col-xl-12 col-12">
              <div className="card h-100 card-lg">
                <div className="px-6 py-6">
                  <CategoryToolbar search={search} setSearch={setSearch} selectedStatus={selectedStatus} setSelectedStatus={setSelectedStatus} />
                </div>
                <div className="p-0 card-body">
                  <div className="table-responsive">
                    <table className="table mb-0 text-center table-centered table-hover text-nowrap table-borderless table-with-checkbox">
                      <thead className="bg-light"><tr><th>Icon</th><th>Name</th><th>Action</th></tr></thead>
                      <tbody>
                        {categories.map((category) => (
                          <tr key={category.id}>
                            <td><a href="#!" onClick={(e)=>e.preventDefault()}><img src={`/storage/${category.image}`} alt="" className="icon-shape icon-md" /></a></td>
                            <td>{category.name}</td>
                            <td><CategoryActions category={category} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <Pagination paginator={paginator} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </BackendLayout>
  );
}
