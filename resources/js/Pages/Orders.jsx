import { useState } from "react";
import { Link } from "react-router-dom";
//import BackendLayout from "../layouts/BackendLayout.jsx";
import { MOCK_ORDERS } from "./mockData.js";
import { toast } from "react-toastify";

const PAYMENT_STATUSES = ["pending", "paid", "failed"];
const ORDER_STATUSES = ["pending", "processing", "shipped", "delivered", "canceled", "failed"];

const formatDate = (value) => {
  if (!value) return "-";
  return new Date(value).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true });
};

function Badge({ status }) {
  const value = String(status || "").toLowerCase();
  const classes = {
    pending: "bg-light-warning text-dark-warning",
    processing: "bg-light-info text-dark-info",
    shipped: "bg-light-info text-dark-info",
    delivered: "bg-light-success text-dark-success",
    paid: "bg-light-success text-dark-success",
    success: "bg-light-success text-dark-success",
    failed: "bg-light-danger text-dark-danger",
    canceled: "bg-light-danger text-dark-danger",
    cancelled: "bg-light-danger text-dark-danger",
  };
  return <span className={"badge " + (classes[value] || "bg-light-secondary text-dark")}>{String(status || "-").toUpperCase()}</span>;
}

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

export default function Orders() {
  const [orders, setOrders] = useState(MOCK_ORDERS.map(o => ({ ...o })));
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ payment_status: "pending", order_status: "pending" });

  const startEdit = (order) => {
    setEditingId(order.id);
    setForm({ payment_status: order.payment_status || "pending", order_status: order.order_status || "pending" });
  };
  const cancelEdit = () => setEditingId(null);
  const saveStatus = (id) => {
    setOrders((os) => os.map((o) => (o.id === id ? { ...o, ...form } : o)));
    setEditingId(null);
    toast.success("Status updated (mock)");
  };
  const paginator = { data: orders, from: orders.length ? 1 : 0, to: orders.length, total: orders.length, links: [] };

  return (
    <BackendLayout>
      <main className="main-content-wrapper">
        <div className="container">
          <div className="row mb-8">
            <div className="col-md-12">
              <div>
                <h2>Order List</h2>
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb mb-0">
                    <li className="breadcrumb-item"><Link to="/dashboard">Dashboard</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Order List</li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-12 col-12 mb-5">
              <div className="card h-100 card-lg">
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-centered table-hover text-nowrap table-borderless mb-0">
                      <thead className="bg-light">
                        <tr>
                          <th>Invoice</th>
                          <th>Date & Time</th>
                          <th>Payment Method</th>
                          <th>Payment Status</th>
                          <th>Order Status</th>
                          <th>Total Amount</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => {
                          const isEditing = editingId === order.id;
                          return (
                            <tr key={order.id}>
                              <td><span className="text-reset">FC#{order.id}</span></td>
                              <td>{formatDate(order.created_at)}</td>
                              <td>{String(order.payment_method || "").toUpperCase()}</td>
                              <td>
                                {isEditing ? (
                                  <select className="form-select form-select-sm" value={form.payment_status} onChange={(e) => setForm((f) => ({ ...f, payment_status: e.target.value }))}>
                                    {PAYMENT_STATUSES.map((s) => <option key={s} value={s}>{s.toUpperCase()}</option>)}
                                  </select>
                                ) : <Badge status={order.payment_status} />}
                              </td>
                              <td>
                                {isEditing ? (
                                  <select className="form-select form-select-sm" value={form.order_status} onChange={(e) => setForm((f) => ({ ...f, order_status: e.target.value }))}>
                                    {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s.toUpperCase()}</option>)}
                                  </select>
                                ) : <Badge status={order.order_status} />}
                              </td>
                              <td>${Number(order.total || 0).toFixed(2)}</td>
                              <td>
                                {isEditing ? (
                                  <div className="d-flex gap-2">
                                    <button type="button" className="btn btn-sm main-theme" onClick={() => saveStatus(order.id)}>Save</button>
                                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={cancelEdit}>Cancel</button>
                                  </div>
                                ) : (
                                  <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => startEdit(order)}>Edit</button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                        {orders.length === 0 && <tr><td colSpan="7" className="text-center text-muted py-6">No orders found.</td></tr>}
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
