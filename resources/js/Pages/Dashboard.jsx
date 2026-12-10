import { Link } from "react-router-dom";
//import BackendLayout from "../layouts/BackendLayout.jsx";
import { MOCK_STATS, MOCK_RECENT_ORDERS } from "./mockData.js";

function StatCard({ title, value, subtitle, icon, color }) {
  return (
    <div className="col-lg-3 col-md-6 col-12 mb-6">
      <div className="card h-100 card-lg">
        <div className="card-body p-6">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="mb-0 fs-5">{title}</h4>
            <div className={"icon-shape icon-md rounded-circle " + (color || "bg-light-info text-dark-info")}>
              <i className={`bi ${icon} fs-5`}></i>
            </div>
          </div>
          <h2 className="mb-1 fw-bold">{value}</h2>
          <span className="text-muted">{subtitle}</span>
        </div>
      </div>
    </div>
  );
}

const formatDate = (value) => {
  if (!value) return "-";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString();
};

const customerName = (order) => {
  const user = order?.user;
  if (!user) return "-";
  const name = `${user.firstName || ""} ${user.lastName || ""}`.trim();
  return name || user.email || "-";
};

const statusClass = (status) => {
  switch ((status || "").toLowerCase()) {
    case "pending": return "bg-light-warning text-dark-warning";
    case "completed":
    case "delivered":
    case "shipped": return "bg-light-primary text-dark-primary";
    case "canceled":
    case "cancelled":
    case "failed": return "bg-light-danger text-dark-danger";
    default: return "bg-light-info text-dark-info";
  }
};

export default function Dashboard() {
  const stats = MOCK_STATS;
  const recentOrders = MOCK_RECENT_ORDERS;
  const earnings = Number(stats.earnings || 0);
  const ordersCount = Number(stats.orders || 0);
  const customersCount = Number(stats.customers || 0);
  const productsCount = Number(stats.products || 0);

  return (
    <BackendLayout>
      <main className="main-content-wrapper">
        <section className="container">
          <div className="row mb-8">
            <div className="col-md-12">
              <div className="card bg-light border-0 rounded-4">
                <div className="card-body p-lg-10">
                  <h1 className="mb-2">YHA Online-Shop Dashboard</h1>
                  <p className="mb-4 text-muted">Overview based on mock data.</p>
                  <div className="d-flex gap-2 flex-wrap">
                    <Link to="/dashboard/products/add" className="btn main-theme">Create Product</Link>
                    <Link to="/dashboard/orders" className="btn btn-outline-secondary">View Orders</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <StatCard title="Earnings" value={earnings.toFixed(2)} subtitle="Total (excluding failed/canceled)" icon="bi-currency-dollar" color="bg-light-danger text-dark-danger" />
            <StatCard title="Orders" value={ordersCount} subtitle="Total orders" icon="bi-cart" color="bg-light-warning text-dark-warning" />
            <StatCard title="Customers" value={customersCount} subtitle="Registered customers" icon="bi-people" color="bg-light-info text-dark-info" />
            <StatCard title="Products" value={productsCount} subtitle="Products in catalog" icon="bi-box-seam" color="bg-light-success text-dark-success" />
          </div>

          <div className="col-12 mb-6">
            <div className="card h-100 card-lg">
              <div className="p-6 d-flex justify-content-between align-items-center">
                <h3 className="mb-0 fs-5">Recent Orders</h3>
                <Link to="/dashboard/orders" className="btn btn-sm btn-outline-primary">All Orders</Link>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-centered table-borderless text-nowrap table-hover mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th scope="col">Order ID</th>
                        <th scope="col">Customer</th>
                        <th scope="col">Date</th>
                        <th scope="col">Payment</th>
                        <th scope="col">Total</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.length > 0 ? (
                        recentOrders.map((order) => (
                          <tr key={order.id}>
                            <td>#{order.id}</td>
                            <td>{customerName(order)}</td>
                            <td>{formatDate(order.created_at)}</td>
                            <td className="text-uppercase">{order.payment_method || "-"}</td>
                            <td>${Number(order.total || 0).toFixed(2)}</td>
                            <td><span className={`badge ${statusClass(order.order_status)}`}>{order.order_status || "unknown"}</span></td>
                          </tr>
                        ))
                      ) : (
                        <tr><td colSpan="6" className="text-center text-muted py-6">No orders found.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </BackendLayout>
  );
}
