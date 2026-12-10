import ProfileLayout from "../layouts/ProfileLayout.jsx";
import { MOCK_WISHLIST } from "./mockData.js";
import { addToCart } from "../utils/CartWishManage.js";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

export default function WishList() {
  const products = MOCK_WISHLIST;
  return (
    <ProfileLayout>
      <div className="py-6 p-md-6 p-lg-10">
        <div className="mb-8">
          <h2 className="mb-0">My Wishlist</h2>
          <p>There are {products.length} products in this wishlist.</p>
        </div>
        <div className="table-responsive">
          <table className="table text-nowrap">
            <thead className="table-light"><tr><th></th><th>Product</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {products.map((w) => {
                const p = w.product; const cat = p?.category || {};
                let image = ""; try { const arr = JSON.parse(p?.image||"[]"); image = Array.isArray(arr)?arr[0]:arr; } catch { image=""; }
                const price = p?.sale_price || p?.price;
                return (
                  <tr key={w.id}>
                    <td className="align-middle">{image ? <img src={`/images/products/${image}`} alt={p?.name} className="img-fluid icon-shape icon-xxl" /> : null}</td>
                    <td className="align-middle"><h5 className="fs-6 mb-0"><Link to={`/product/${cat.slug}/${p.slug}`} className="text-inherit">{p?.name}</Link></h5></td>
                    <td className="align-middle">${Number(price||0).toFixed(2)}</td>
                    <td className="align-middle">{Number(p?.status)===1 ? <span className="badge bg-light-primary text-dark-primary">In Stock</span> : <span className="badge bg-light-danger text-dark-danger">Out of Stock</span>}</td>
                    <td className="align-middle">
                      <div className="d-flex gap-2">
                        <button type="button" className="btn btn-sm main-theme" disabled={Number(p?.status)!==1} onClick={() => { addToCart(p,1); toast.success("Added to cart"); }}>Add to Cart</button>
                        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => toast.info("Removed (mock)")}>Remove</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {products.length === 0 && <tr><td colSpan="5" className="text-center text-muted py-6">No products in wishlist.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </ProfileLayout>
  );
}
