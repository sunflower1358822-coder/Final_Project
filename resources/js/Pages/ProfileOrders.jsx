import ProfileLayout from "../layouts/ProfileLayout.jsx";
import { MOCK_ORDERS } from "./mockData.js";

export default function ProfileOrders() {
  const orders = MOCK_ORDERS;
  return (
    <ProfileLayout>
      <div className="py-6 p-md-6 p-lg-10">
        <h2 className="mb-6">Your Orders</h2>
        <div className="table-responsive-xxl border-0">
          <table className="table mb-0 text-nowrap table-centered">
            <thead className="bg-light">
              <tr><th>&nbsp;</th><th>Product</th><th>Invoice ID</th><th>Date</th><th>Items</th><th>Order Status</th><th>Amount</th></tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const first = order?.invoice_orders?.[0];
                let image = ""; try { image = JSON.parse(first?.product?.image || "[]")[0] || ""; } catch { image = ""; }
                const name = first?.product?.name || "Product";
                const count = (order.invoice_orders || []).length;
                const status = order.order_status || "pending";
                const badge = status === "canceled" || status === "failed" ? "bg-danger" : status === "shipped" ? "bg-info" : status === "delivered" ? "bg-success" : "bg-warning";
                return (
                  <tr key={order.id}>
                    <td className="align-middle border-top-0 w-0">{image ? <img src={`/images/products/${image}`} alt={name} className="icon-shape icon-xl" /> : null}</td>
                    <td className="align-middle border-top-0"><h6 className="mb-0">{name}</h6></td>
                    <td className="align-middle border-top-0">#{order.id}</td>
                    <td className="align-middle border-top-0">{new Date(order.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</td>
                    <td className="align-middle border-top-0">{count}</td>
                    <td className="align-middle border-top-0"><span className={`badge ${badge}`}>{status}</span></td>
                    <td className="align-middle border-top-0">${Number(order.total || 0).toFixed(2)}</td>
                  </tr>
                );
              })}
              {orders.length === 0 && <tr><td colSpan="7" className="text-center text-muted py-6">No orders found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </ProfileLayout>
  );
}
