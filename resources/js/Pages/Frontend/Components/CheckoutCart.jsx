import { useEffect, useMemo, useState } from "react";
import { removeCartItem, updateCartItemQuantity } from "../utils/CartWishManage.js";

export default function CheckoutCart() {
  const [cart, setCart] = useState([]);
  useEffect(() => {
    const sync = () => { try { const p = JSON.parse(localStorage.getItem("cartList")||"[]"); setCart(Array.isArray(p)?p:[]); } catch { setCart([]); } };
    sync();
    window.addEventListener("cart-updated", sync);
    return () => window.removeEventListener("cart-updated", sync);
  }, []);
  const total = useMemo(() => cart.reduce((s,p)=>s+(Number(p.price)||0)*(Number(p.quantity)||0),0), [cart]);
  return (
    <div className="col-md-12 offset-xl-1 col-xl-4 col-lg-6">
      <div className="mt-4 mt-lg-0">
        <div className="shadow-sm card">
          <h5 className="px-6 py-4 mb-0 bg-transparent">Order Details</h5>
          <ul className="list-group list-group-flush">
            {cart.length === 0 ? (
              <li className="px-4 py-3 list-group-item text-muted">Your cart is empty</li>
            ) : cart.map((p) => (
              <li key={p.id} className="px-4 py-3 list-group-item">
                <div className="row align-items-center">
                  <div className="col-2 col-md-2"><img src={`/images/products/${p.image}`} alt={p.name} className="img-fluid" /></div>
                  <div className="col-4 col-md-4"><h6 className="mb-0">{p.name}</h6><span><small className="text-muted">.98 / lb</small></span></div>
                  <div className="col-3 col-md-3 text-center">
                    <div className="d-inline-flex align-items-center gap-1">
                      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => updateCartItemQuantity(p.id, Number(p.quantity)-1)}>−</button>
                      <span className="px-1">{p.quantity}</span>
                      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => updateCartItemQuantity(p.id, Number(p.quantity)+1)}>+</button>
                    </div>
                    <button type="button" className="btn btn-link btn-sm text-danger p-0 d-block mx-auto mt-1" onClick={() => removeCartItem(p.id)}>Remove</button>
                  </div>
                  <div className="col-3 text-lg-end text-start text-md-end col-md-3"><span className="fw-bold">${(p.price*p.quantity).toFixed(2)}</span></div>
                </div>
              </li>
            ))}
            <li className="px-4 py-3 list-group-item">
              <div className="d-flex align-items-center justify-content-between fw-bold"><div>Total</div><div>${total.toFixed(2)}</div></div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
